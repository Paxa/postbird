#!/bin/bash
set -euo pipefail

# Repack the macOS direct-download DMG so it ships the unpacked Postbird.app
# directly instead of Electrobun's self-extracting wrapper.
#
# Electrobun's default macOS DMG wraps Postbird.app inside a self-extractor
# whose launcher unpacks Resources/<hash>.tar.zst and swaps the .app bundle
# on first launch, which triggers macOS's "would like to update or delete
# other apps" (App Management) prompt. Shipping the unpacked inner .app
# directly avoids that prompt while keeping the .tar.zst / .patch /
# update.json auto-updater artifacts untouched.
#
# Usage:
#   bash scripts/repack_macos_dmg.sh [output.dmg]
#
# Optional signing & notarization env vars (local runs stay unsigned when unset):
#   APPLE_SIGNING_IDENTITY (or ELECTROBUN_DEVELOPER_ID)
#   APPLE_API_KEY          (or ELECTROBUN_APPLEAPIKEY)
#   APPLE_API_ISSUER       (or ELECTROBUN_APPLEAPIISSUER)
#   APPLE_API_KEY_PATH     (or ELECTROBUN_APPLEAPIKEYPATH)

if ! command -v zstd >/dev/null 2>&1; then
  echo "Error: zstd is required (install with: brew install zstd)" >&2
  exit 1
fi

shopt -s nullglob
ARCHIVES=(artifacts/*-Postbird.app.tar.zst)
if [ "${#ARCHIVES[@]}" -eq 0 ]; then
  ARCHIVES=(build/stable-macos-*/Postbird.app/Contents/Resources/*.tar.zst)
fi
shopt -u nullglob

if [ "${#ARCHIVES[@]}" -ne 1 ]; then
  echo "Error: expected exactly one macOS Postbird.app .tar.zst archive, found ${#ARCHIVES[@]}" >&2
  exit 1
fi
ARCHIVE="${ARCHIVES[0]}"

OUT_DMG="${1:-}"
if [ -z "$OUT_DMG" ]; then
  shopt -s nullglob
  EXISTING_DMGS=(artifacts/*.dmg)
  shopt -u nullglob
  if [ "${#EXISTING_DMGS[@]}" -eq 1 ]; then
    OUT_DMG="${EXISTING_DMGS[0]}"
  elif [ "${#EXISTING_DMGS[@]}" -eq 0 ]; then
    ARCH="$(uname -m)"
    [ "$ARCH" = "x86_64" ] && ARCH="x64"
    OUT_DMG="artifacts/Postbird-macos-${ARCH}.dmg"
  else
    echo "Error: expected at most one existing DMG in artifacts/, found ${#EXISTING_DMGS[@]}" >&2
    exit 1
  fi
fi

WORK_DIR=$(mktemp -d)
trap 'rm -rf "$WORK_DIR"' EXIT

STAGE_DIR="$WORK_DIR/stage"
mkdir -p "$STAGE_DIR"

echo "==> Extracting unpacked Postbird.app from $ARCHIVE..."
zstd -dc "$ARCHIVE" | tar -xpf - -C "$STAGE_DIR"

APP_BUNDLE="$STAGE_DIR/Postbird.app"
if [ ! -d "$APP_BUNDLE" ]; then
  echo "Error: expected Postbird.app inside $ARCHIVE" >&2
  exit 1
fi

for required in \
  "Contents/MacOS/launcher" \
  "Contents/MacOS/bun" \
  "Contents/Resources/main.js" \
  "Contents/Resources/version.json"; do
  if [ ! -f "$APP_BUNDLE/$required" ]; then
    echo "Error: unpacked app is missing $required" >&2
    exit 1
  fi
done

shopt -s nullglob
NESTED_ARCHIVES=("$APP_BUNDLE"/Contents/Resources/*.tar.zst)
shopt -u nullglob
if [ "${#NESTED_ARCHIVES[@]}" -ne 0 ]; then
  echo "Error: extracted Postbird.app still contains a nested .tar.zst self-extractor archive" >&2
  exit 1
fi

SIGNING_IDENTITY="${APPLE_SIGNING_IDENTITY:-${ELECTROBUN_DEVELOPER_ID:-}}"
API_KEY="${APPLE_API_KEY:-${ELECTROBUN_APPLEAPIKEY:-}}"
API_ISSUER="${APPLE_API_ISSUER:-${ELECTROBUN_APPLEAPIISSUER:-}}"
API_KEY_PATH="${APPLE_API_KEY_PATH:-${ELECTROBUN_APPLEAPIKEYPATH:-}}"

if [ -n "$SIGNING_IDENTITY" ]; then
  echo "==> Verifying inner Postbird.app code signature..."
  codesign --verify --deep --strict --verbose=2 "$APP_BUNDLE"
  # Staple the inner app if Electrobun already notarized it during `bun run dist`.
  xcrun stapler staple "$APP_BUNDLE" >/dev/null 2>&1 || true
fi

ln -s /Applications "$STAGE_DIR/Applications"

TMP_DMG="$WORK_DIR/Postbird.dmg"
echo "==> Creating ULFO DMG at $OUT_DMG..."
for attempt in 1 2 3; do
  rm -f "$TMP_DMG"
  if hdiutil create \
    -volname "Postbird" \
    -srcfolder "$STAGE_DIR" \
    -ov \
    -format ULFO \
    "$TMP_DMG"; then
    break
  fi
  if [ "$attempt" -eq 3 ]; then
    echo "Error: hdiutil create failed after 3 attempts" >&2
    exit 1
  fi
  echo "hdiutil create attempt $attempt failed (likely Resource busy); retrying in 5s..." >&2
  sleep 5
done

mkdir -p "$(dirname "$OUT_DMG")"
mv -f "$TMP_DMG" "$OUT_DMG"

if [ -n "$SIGNING_IDENTITY" ]; then
  echo "==> Signing DMG..."
  codesign --force --timestamp --sign "$SIGNING_IDENTITY" "$OUT_DMG"
fi

if [ -n "$API_KEY" ] || [ -n "$API_ISSUER" ] || [ -n "$API_KEY_PATH" ]; then
  if [ -z "$API_KEY" ] || [ -z "$API_ISSUER" ] || [ -z "$API_KEY_PATH" ]; then
    echo "Error: partial notarization config; set APPLE_API_KEY, APPLE_API_ISSUER, and APPLE_API_KEY_PATH together" >&2
    exit 1
  fi
  echo "==> Submitting DMG for notarization..."
  NOTARY_JSON=$(xcrun notarytool submit "$OUT_DMG" \
    --key "$API_KEY_PATH" \
    --key-id "$API_KEY" \
    --issuer "$API_ISSUER" \
    --wait \
    --output-format json)
  echo "$NOTARY_JSON"
  NOTARY_STATUS=$(printf '%s' "$NOTARY_JSON" | bun -e 'console.log(JSON.parse(await Bun.stdin.text()).status ?? "")')
  NOTARY_ID=$(printf '%s' "$NOTARY_JSON" | bun -e 'console.log(JSON.parse(await Bun.stdin.text()).id ?? "")')
  if [ "$NOTARY_STATUS" != "Accepted" ]; then
    echo "Error: notarization failed with status: ${NOTARY_STATUS:-unknown}" >&2
    if [ -n "$NOTARY_ID" ]; then
      xcrun notarytool log "$NOTARY_ID" \
        --key "$API_KEY_PATH" \
        --key-id "$API_KEY" \
        --issuer "$API_ISSUER" || true
    fi
    exit 1
  fi
  echo "==> Stapling notarization ticket to DMG..."
  xcrun stapler staple "$OUT_DMG"
fi

echo "==> Repacked DMG ready:"
ls -lh "$OUT_DMG"

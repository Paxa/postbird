#!/bin/sh
# Write the listing text in this folder into the pending Partner Center submission.
# Dry run unless --apply is given. Needs the MSSTORE_* credentials (see `asc msstore --help`).
# The product must already have a first submission; the API cannot create one.
set -eu
cd "$(dirname "$0")"
: "${MSSTORE_PRODUCT_ID:?set MSSTORE_PRODUCT_ID to the 12-character Store ID}"
mode=--dry-run
[ "${1:-}" = "--apply" ] && mode=
exec asc msstore listings update $mode --product-id "$MSSTORE_PRODUCT_ID" --locale en-us \
  --title-file title.txt --short-description-file short-description.txt \
  --description-file description.txt --release-notes-file release-notes.txt \
  --features-file features.txt --keywords-file keywords.txt

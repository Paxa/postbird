<#
Packs the Electrobun Windows build into an MSIX for the Microsoft Store.

Run after `bun run dist` on Windows. Electrobun leaves the app next to the
setup exe as a .tar.zst payload (artifacts\stable-win-x64-Postbird.tar.zst),
holding Postbird\bin\launcher.exe and Postbird\Resources\.... This script
unpacks that, makes the build look store-managed, adds the manifest and logos,
and runs makeappx. The result is unsigned: the Store signs it.

Env (non-secret repo variables, from Partner Center > Product identity):
  MSSTORE_IDENTITY_NAME            Package/Identity/Name
  MSSTORE_PUBLISHER                Package/Identity/Publisher, "CN=..."
  MSSTORE_PUBLISHER_DISPLAY_NAME   Package/Properties/PublisherDisplayName
Optional:
  -ValidateOnly                    pack a stub payload to check the manifest, no build needed
  MSIX_OUT_DIR                     default build\msix
  SMOKE_TEST=1                     sideload the package and check it starts

Store builds must not update themselves from GitHub, so version.json gets the
identifier electrobun/host/updater.ts treats as store managed.
#>
param([switch]$ValidateOnly)
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$storeIdentifier = "com.postbird.PostbirdApp"   # APP_STORE_IDENTIFIER in electrobun/host/updater.ts

foreach ($name in "MSSTORE_IDENTITY_NAME", "MSSTORE_PUBLISHER", "MSSTORE_PUBLISHER_DISPLAY_NAME") {
  if (-not [Environment]::GetEnvironmentVariable($name)) {
    throw "$name is empty. Set it as a repository variable from Partner Center > Product identity."
  }
}

$pkg = Get-Content package.json -Raw | ConvertFrom-Json
if ($pkg.version -notmatch '^\d+\.\d+\.\d+$') { throw "package.json version '$($pkg.version)' is not x.y.z." }
# The Store requires the fourth part to be 0.
$version = "$($pkg.version).0"

$outDir = if ($env:MSIX_OUT_DIR) { $env:MSIX_OUT_DIR } else { "build\msix" }
$staging = Join-Path $outDir "staging"
Remove-Item -Recurse -Force $outDir -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $staging | Out-Null

# 1. The app folder from Electrobun's payload. With -ValidateOnly a stub stands in, so a
# manifest schema error fails in seconds instead of after the build (makeappx checks the
# manifest whatever the payload holds).
if ($ValidateOnly) {
  $stub = Join-Path $outDir "unpacked\Postbird"
  New-Item -ItemType Directory -Path "$stub\bin", "$stub\Resources" | Out-Null
  Set-Content "$stub\bin\launcher.exe" "stub"
  Set-Content "$stub\Resources\version.json" '{"identifier":"org.paxa.postbird"}'
}
$unpacked = Join-Path $outDir "unpacked"
if (-not $ValidateOnly) {
  $payloads = @(Get-ChildItem artifacts -Filter "*win-x64-Postbird.tar.zst" -File)
  if ($payloads.Count -ne 1) { throw "Expected one *win-x64-Postbird.tar.zst in artifacts\, found $($payloads.Count)." }
  New-Item -ItemType Directory -Path $unpacked | Out-Null
  # Windows ships bsdtar; it reads zstd.
  tar -xf $payloads[0].FullName -C $unpacked
  if ($LASTEXITCODE -ne 0) { throw "tar could not unpack $($payloads[0].Name) (exit $LASTEXITCODE)." }
}

$app = Join-Path $unpacked "Postbird"
foreach ($required in "bin\launcher.exe", "Resources\version.json") {
  if (-not (Test-Path (Join-Path $app $required))) {
    Get-ChildItem $unpacked -Recurse -Depth 2 | Select-Object -First 40 FullName
    throw "$required is missing from the payload. Electrobun's layout changed; update this script and the manifest's Executable."
  }
}
Copy-Item -Path (Join-Path $app "*") -Destination $staging -Recurse -Force

# 2. Store managed: no self-updater, no "Check for Updates".
$versionFile = Join-Path $staging "Resources\version.json"
$info = Get-Content $versionFile -Raw | ConvertFrom-Json
$info.identifier = $storeIdentifier
$info | ConvertTo-Json -Compress | Set-Content -Path $versionFile -Encoding utf8NoBOM

# Electrobun rewrites bun.exe's icon, which leaves a PE that still runs but that signtool
# (and so the MSIX signing step) rejects with 0x800700C1. Ship the unpatched binary of the
# same Bun build instead; only the hidden helper process loses its icon.
$packagedBun = Join-Path $staging "bin\bun.exe"
if (-not $ValidateOnly -and (Test-Path $packagedBun)) {
  $packagedRev = (& $packagedBun --revision 2>&1 | Out-String).Trim()   # e.g. 1.4.4+38afee6c8
  $bunVersion = $packagedRev.Split("+")[0]
  $zip = Join-Path $outDir "bun-windows-x64.zip"
  $url = "https://github.com/oven-sh/bun/releases/download/bun-v$bunVersion/bun-windows-x64.zip"
  Invoke-WebRequest -Uri $url -OutFile $zip
  Expand-Archive -Path $zip -DestinationPath (Join-Path $outDir "bun-orig") -Force
  $origBun = Join-Path $outDir "bun-orig\bun-windows-x64\bun.exe"
  $origRev = (& $origBun --revision 2>&1 | Out-String).Trim()
  if ($origRev -ne $packagedRev) {
    throw "Downloaded Bun is '$origRev' but the build ships '$packagedRev'; cannot swap in the unpatched binary."
  }
  Copy-Item $origBun $packagedBun -Force
  Write-Host "Replaced the icon-patched bun.exe with the unpatched $origRev from $url."
}

# 3. Manifest and logos.
$manifest = Get-Content packaging\msstore\AppxManifest.xml.in -Raw
$manifest = $manifest.Replace("@IDENTITY_NAME@", $env:MSSTORE_IDENTITY_NAME).
  Replace("@PUBLISHER@", $env:MSSTORE_PUBLISHER).
  Replace("@PUBLISHER_DISPLAY_NAME@", $env:MSSTORE_PUBLISHER_DISPLAY_NAME).
  Replace("@VERSION@", $version)
if ($manifest -match '@[A-Z_]+@') { throw "Unfilled manifest token: $($Matches[0])" }
Set-Content -Path (Join-Path $staging "AppxManifest.xml") -Value $manifest -Encoding utf8NoBOM
Copy-Item -Recurse -Force packaging\msstore\Assets (Join-Path $staging "Assets")

# 4. Pack.
$makeappx = Get-ChildItem "${env:ProgramFiles(x86)}\Windows Kits\10\bin\*\x64\makeappx.exe" -ErrorAction SilentlyContinue |
  Sort-Object { [version](Split-Path (Split-Path $_.FullName) -Parent | Split-Path -Leaf) } -Descending | Select-Object -First 1
if (-not $makeappx) { throw "makeappx.exe not found. Install the Windows 10/11 SDK." }
$msix = Join-Path $outDir "Postbird-$version-x64.msix"
& $makeappx.FullName pack /d $staging /p $msix /o
if ($LASTEXITCODE -ne 0) { throw "makeappx pack failed (exit $LASTEXITCODE)." }
Write-Host "Packed $msix"
if ($ValidateOnly) { Write-Host "Manifest is valid (stub payload)."; return }

# 5. Sideload smoke test: a throwaway cert whose subject equals the publisher.
if ($env:SMOKE_TEST -eq "1") {
  $cert = New-SelfSignedCertificate -Type Custom -Subject $env:MSSTORE_PUBLISHER `
    -KeyUsage DigitalSignature -FriendlyName "Postbird smoke test" `
    -CertStoreLocation Cert:\CurrentUser\My `
    -TextExtension @("2.5.29.37={text}1.3.6.1.5.5.7.3.3", "2.5.29.19={text}")
  $signtool = Get-ChildItem "${env:ProgramFiles(x86)}\Windows Kits\10\bin\*\x64\signtool.exe" |
    Sort-Object { [version](Split-Path (Split-Path $_.FullName) -Parent | Split-Path -Leaf) } -Descending | Select-Object -First 1
  Write-Host "Signing with $($signtool.FullName)"
  $signed = Join-Path $outDir "smoke.msix"
  Copy-Item $msix $signed
  & $signtool.FullName sign /fd SHA256 /sha1 $cert.Thumbprint $signed
  if ($LASTEXITCODE -ne 0) { throw "signtool failed (exit $LASTEXITCODE)." }
  # The package only installs if its signer is trusted.
  $cer = Join-Path $outDir "smoke.cer"
  Export-Certificate -Cert $cert -FilePath $cer | Out-Null
  Import-Certificate -FilePath $cer -CertStoreLocation Cert:\LocalMachine\TrustedPeople | Out-Null
  try {
    Add-AppxPackage -Path $signed
    $installed = Get-AppxPackage -Name $env:MSSTORE_IDENTITY_NAME
    if (-not $installed) { throw "Add-AppxPackage succeeded but the package is not installed." }
    Start-Process "shell:AppsFolder\$($installed.PackageFamilyName)!Postbird"
    Start-Sleep -Seconds 20
    $running = @(Get-Process -Name launcher, bun -ErrorAction SilentlyContinue |
      Where-Object { $_.Path -like "$($installed.InstallLocation)*" })
    if ($running.Count -eq 0) { throw "Postbird did not stay running 20 seconds after launch." }
    Write-Host "Smoke test passed: $($running.Count) process(es) running from $($installed.InstallLocation)"
  } finally {
    Get-Process -Name launcher, bun -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Get-AppxPackage -Name $env:MSSTORE_IDENTITY_NAME | Remove-AppxPackage -ErrorAction SilentlyContinue
    Remove-Item $signed, $cer -ErrorAction SilentlyContinue
  }
}

if ($env:GITHUB_OUTPUT) { "msix=$msix" | Out-File -Append -FilePath $env:GITHUB_OUTPUT -Encoding utf8 }

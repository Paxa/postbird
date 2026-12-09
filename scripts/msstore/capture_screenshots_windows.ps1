<#
Capture the Microsoft Store screenshots from a built Windows app, on a CI runner.

The app has a built-in tour (scripts/appstore/screenshot_tour.ts, switched on by
POSTBIRD_SCREENSHOT_TOUR=true). It connects to a demo database, walks through the scenes and
prints "[screenshot] ready <scene>" for each one. This script starts a throwaway PostgreSQL
with scripts/appstore/seed_demo_db.sql, runs the app, and saves the window as a PNG every
time a scene is ready.

  -AppDir  the unpacked app folder (the one holding bin\launcher.exe), e.g. build\msix\staging
  -OutDir  where the PNGs and tour.log go

Needs a PostgreSQL install on the machine (windows-latest has one under Program Files).
#>
param(
  [Parameter(Mandatory)][string]$AppDir,
  [string]$OutDir = "build\screenshots",
  [int]$TimeoutSec = 240
)
$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$AppDir = Resolve-Path $AppDir
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$OutDir = Resolve-Path $OutDir
$log = Join-Path $OutDir "tour.log"
$launcher = Join-Path $AppDir "bin\launcher.exe"
if (-not (Test-Path $launcher)) { throw "No launcher.exe in $AppDir\bin." }

# 1. A throwaway PostgreSQL on 5432 (the tour connects to localhost:5432), trust auth.
$pgBin = Get-ChildItem "${env:ProgramFiles}\PostgreSQL\*\bin\initdb.exe" -ErrorAction SilentlyContinue |
  Sort-Object { [int](Split-Path (Split-Path $_.FullName) -Parent | Split-Path -Leaf) } -Descending |
  Select-Object -First 1
if (-not $pgBin) { throw "No PostgreSQL install found under Program Files." }
$pgBin = Split-Path $pgBin.FullName
Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue | Where-Object Status -eq Running |
  Stop-Service -Force -ErrorAction SilentlyContinue
$data = Join-Path ([System.IO.Path]::GetTempPath()) "postbird-demo-pg"
Remove-Item -Recurse -Force $data -ErrorAction SilentlyContinue
Write-Host "initdb..."
& "$pgBin\initdb.exe" -D $data -U postgres -A trust -E UTF8 | Out-Null
if ($LASTEXITCODE -ne 0) { throw "initdb failed." }
# pg_ctl, because postgres.exe refuses to run as the runner's administrator account and pg_ctl
# drops those rights. Wait on pg_ctl's own process only: Start-Process -Wait, or a pipe, would also
# wait for the server it leaves running.
$ctl = Start-Process -FilePath "$pgBin\pg_ctl.exe" -PassThru -NoNewWindow `
  -RedirectStandardOutput (Join-Path $OutDir "pg_ctl.log") -RedirectStandardError (Join-Path $OutDir "pg_ctl.err") `
  -ArgumentList ('-D "{0}" -o "-p 5432" -l "{1}" start' -f $data, (Join-Path $OutDir "postgres.log"))
[void]$ctl.WaitForExit(30000)
$ready = $false
foreach ($i in 1..60) {
  & "$pgBin\pg_isready.exe" -h localhost -p 5432 -q
  if ($LASTEXITCODE -eq 0) { $ready = $true; break }
  Start-Sleep -Seconds 1
}
if (-not $ready) { throw "PostgreSQL did not accept connections within 60 s; see postgres.log." }
Write-Host "PostgreSQL started from $pgBin"
& "$pgBin\createdb.exe" -U postgres -h localhost postbird_demo
& "$pgBin\psql.exe" -U postgres -h localhost -d postbird_demo -v ON_ERROR_STOP=1 -q `
  -f (Join-Path $root "scripts\appstore\seed_demo_db.sql") | Out-Null
if ($LASTEXITCODE -ne 0) { throw "Seeding the demo database failed." }

# 2. Window capture helpers.
Add-Type -AssemblyName System.Drawing
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class PbWin {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc p, IntPtr l);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint flags);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Ansi)]
  public struct DEVMODE {
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string dmDeviceName;
    public ushort dmSpecVersion, dmDriverVersion, dmSize, dmDriverExtra;
    public uint dmFields; public int dmPositionX, dmPositionY; public uint dmDisplayOrientation, dmDisplayFixedOutput;
    public short dmColor, dmDuplex, dmYResolution, dmTTOption, dmCollate;
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string dmFormName;
    public ushort dmLogPixels; public uint dmBitsPerPel, dmPelsWidth, dmPelsHeight, dmDisplayFlags, dmDisplayFrequency;
    public uint dmICMMethod, dmICMIntent, dmMediaType, dmDitherType, dmReserved1, dmReserved2, dmPanningWidth, dmPanningHeight;
  }
  [DllImport("user32.dll", CharSet = CharSet.Ansi)] static extern bool EnumDisplaySettings(string dev, int mode, ref DEVMODE dm);
  [DllImport("user32.dll", CharSet = CharSet.Ansi)] static extern int ChangeDisplaySettings(ref DEVMODE dm, uint flags);
  // All distinct "WxH" modes the display driver offers.
  public static string[] Modes() {
    var set = new System.Collections.Generic.SortedSet<string>(); var dm = new DEVMODE(); dm.dmSize = (ushort)Marshal.SizeOf(dm);
    for (int i = 0; EnumDisplaySettings(null, i, ref dm); i++) set.Add(dm.dmPelsWidth + "x" + dm.dmPelsHeight);
    var a = new string[set.Count]; set.CopyTo(a); return a;
  }
  public static int SetMode(int w, int h) {
    var dm = new DEVMODE(); dm.dmSize = (ushort)Marshal.SizeOf(dm);
    if (!EnumDisplaySettings(null, -1, ref dm)) return -100;
    dm.dmPelsWidth = (uint)w; dm.dmPelsHeight = (uint)h; dm.dmFields = 0x80000 | 0x100000;
    return ChangeDisplaySettings(ref dm, 0);
  }
  public static IntPtr Find(string title) {
    IntPtr found = IntPtr.Zero; long best = 0;
    EnumWindows((h, l) => {
      if (!IsWindowVisible(h)) return true;
      var sb = new StringBuilder(256); GetWindowText(h, sb, 256);
      if (sb.ToString() != title) return true;
      RECT r; GetWindowRect(h, out r);
      long area = (long)(r.R - r.L) * (r.B - r.T);
      if (area > best) { best = area; found = h; }
      return true;
    }, IntPtr.Zero);
    return found;
  }
  public static int[] Size(IntPtr h) { RECT r; GetWindowRect(h, out r); return new[] { r.L, r.T, r.R - r.L, r.B - r.T }; }
}
"@
[void][PbWin]::SetProcessDPIAware()

# The runner's screen is 1024x768, which clamps the app window below the Store's 1366x768 minimum.
# Raise the resolution to the largest mode up to 1920x1080 the display driver offers.
$modes = [PbWin]::Modes()
Write-Host "Display modes: $($modes -join ', ')"
$want = $modes | ForEach-Object { $p = $_ -split "x"; [pscustomobject]@{ W = [int]$p[0]; H = [int]$p[1]; Name = $_ } } |
  Where-Object { $_.W -le 1920 -and $_.H -le 1080 -and $_.W -ge 1600 } | Sort-Object { $_.W * $_.H } -Descending | Select-Object -First 1
if ($want) {
  $rc = [PbWin]::SetMode($want.W, $want.H)
  Write-Host "Display set to $($want.Name): result $rc"
  Start-Sleep -Seconds 3
} else { Write-Host "No display mode of 1600x900 or more; capturing at the current size." }

function Save-Window([string]$slug) {
  $h = [PbWin]::Find("Postbird")
  if ($h -eq [IntPtr]::Zero) { Write-Host "no Postbird window for $slug"; return $false }
  $x, $y, $w, $hgt = [PbWin]::Size($h)
  $bmp = New-Object System.Drawing.Bitmap $w, $hgt
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $dc = $g.GetHdc()
  # 2 = PW_RENDERFULLCONTENT, needed for a WebView2 surface.
  $ok = [PbWin]::PrintWindow($h, $dc, 2)
  $g.ReleaseHdc($dc); $g.Dispose()
  # A blank result (all one colour) means PrintWindow could not read the surface.
  $sample = @(); foreach ($px in @(@(10,10), @(($w/2),($hgt/2)), @(($w-10),($hgt-10)), @(($w/3),($hgt/3)))) {
    $sample += $bmp.GetPixel([int]$px[0], [int]$px[1]).ToArgb() }
  $blank = ($sample | Select-Object -Unique).Count -eq 1
  if (-not $ok -or $blank) {
    Write-Host "PrintWindow was blank for $slug; falling back to the screen."
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($x, $y, 0, 0, (New-Object System.Drawing.Size $w, $hgt))
    $g.Dispose()
  }
  # The window rect includes an invisible 8 px resize border on the left, right and bottom (PrintWindow
  # leaves it black). Crop it off and drop the alpha channel.
  $cw = $w - 16; $ch = $hgt - 8
  $crop = $bmp.Clone((New-Object System.Drawing.Rectangle 8, 0, $cw, $ch), [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $bmp.Dispose()
  $file = Join-Path $OutDir "$slug.png"
  $crop.Save($file, [System.Drawing.Imaging.ImageFormat]::Png); $crop.Dispose()
  Write-Host "captured $slug (${cw}x${ch}) blank=$blank"
  return $true
}

# 3. Run the app and capture on every "ready" marker.
$outFile = Join-Path $OutDir "app-stdout.log"
$errFile = Join-Path $OutDir "app-stderr.log"
$env:POSTBIRD_SCREENSHOT_TOUR = "true"
$env:POSTBIRD_DEMO_DB = "postbird_demo"
$env:POSTBIRD_DEMO_USER = "postgres"
Write-Host "Starting the app..."
$app = Start-Process -FilePath $launcher -WorkingDirectory (Split-Path $launcher) -PassThru `
  -RedirectStandardOutput $outFile -RedirectStandardError $errFile
$captured = @(); $seen = 0; $failed = $false; $done = $false
# The tour reports each scene to this port (stdout from the webview is not reliable on Windows).
$port = 47831
$env:POSTBIRD_SCREENSHOT_PORT = "$port"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$port/")
$listener.Start()
$pending = $listener.GetContextAsync()
function Handle-Marker([string]$text) {
  Add-Content $log $text
  if ($text -eq "done") { $script:done = $true }
  elseif ($text -eq "failed") { $script:failed = $true }
  elseif ($text -like "log *") { Write-Host "[tour] $text" }
  elseif ($text -like "ready *") {
    $slug = $text.Substring(6)
    # The login screen prefills the OS user name, which does not belong in a store listing.
    if ($slug -eq "connect") { return }
    if ($script:captured -notcontains $slug -and (Save-Window $slug)) { $script:captured += $slug }
  }
}
$app = Start-Process -FilePath $launcher -WorkingDirectory (Split-Path $launcher) -PassThru `
  -RedirectStandardOutput $outFile -RedirectStandardError $errFile
$deadline = (Get-Date).AddSeconds($TimeoutSec)
try {
  while (-not $done -and -not $failed -and (Get-Date) -lt $deadline) {
    if ($pending.Wait(400)) {
      $ctx = $pending.Result
      $text = [uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart("/"))
      $ctx.Response.StatusCode = 200; $ctx.Response.Close()
      $pending = $listener.GetContextAsync()
      Handle-Marker $text
    }
    # Fallback: the same markers on stdout, where the webview console is forwarded.
    $lines = @(Get-Content $outFile -ErrorAction SilentlyContinue)
    while ($seen -lt $lines.Count) {
      $line = $lines[$seen++]
      if ($line -match '\[screenshot\] (ready \S+|done|failed|log .*)') { Handle-Marker $Matches[1] }
    }
  }
} finally {
  $listener.Stop()
  Get-Process -Name launcher, bun -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  $stop = Start-Process -FilePath "$pgBin\pg_ctl.exe" -PassThru -NoNewWindow -ArgumentList ('-D "{0}" -m immediate stop' -f $data)
  [void]$stop.WaitForExit(30000)
}
Write-Host "Captured: $($captured -join ', ')"
if ($failed) { throw "The screenshot tour reported a failure; see tour.log." }
if (-not $done) { throw "The screenshot tour did not finish within $TimeoutSec s (captured: $($captured -join ', '))." }
if ($captured.Count -lt 4) { throw "Only $($captured.Count) screenshots captured; the Store wants at least four." }

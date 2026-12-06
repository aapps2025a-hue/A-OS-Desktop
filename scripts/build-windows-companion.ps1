$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $root "windows_companion\aos_windows_host.py"
$icon = Join-Path $root "windows_companion\assets\aos-windows.ico"
$work = Join-Path $root "build\A-OS-for-Windows"
$dist = Join-Path $root "dist\windows-companion"
$output = Join-Path $root "public\downloads"

New-Item -ItemType Directory -Force -Path $work, $dist, $output | Out-Null

python -m PyInstaller `
  --noconfirm `
  --clean `
  --onefile `
  --windowed `
  --name "A-OS-for-Windows-Setup" `
  --icon $icon `
  --workpath $work `
  --distpath $dist `
  --specpath $work `
  $source

Copy-Item -Force (Join-Path $dist "A-OS-for-Windows-Setup.exe") (Join-Path $output "A-OS-for-Windows-Setup.exe")
Write-Output "Built public/downloads/A-OS-for-Windows-Setup.exe"

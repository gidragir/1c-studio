$ProgressPreference = 'SilentlyContinue'
$toolsDir = Join-Path $env:USERPROFILE '.tools'
if (!(Test-Path $toolsDir)) {
    New-Item -ItemType Directory -Path $toolsDir -Force | Out-Null
}

$sfxUrl = 'https://github.com/skeeto/w64devkit/releases/download/v2.9.1/w64devkit-x64-2.9.1.7z.exe'
$sfxPath = Join-Path $env:TEMP 'w64devkit.exe'

Write-Host "Downloading w64devkit (GCC/MingW toolchain)..."
Invoke-WebRequest -Uri $sfxUrl -OutFile $sfxPath

Write-Host "Extracting to $toolsDir..."
Start-Process -FilePath $sfxPath -ArgumentList "-y", "-o`"$toolsDir`"" -Wait -NoNewWindow
Remove-Item $sfxPath -Force

$gccBin = Join-Path $toolsDir 'w64devkit\bin'
$currentPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if ($currentPath -notlike "*$gccBin*") {
    [Environment]::SetEnvironmentVariable('Path', "$gccBin;$currentPath", 'User')
    Write-Host "Added GCC toolchain to User PATH: $gccBin"
}

$env:PATH = "$gccBin;$env:PATH"

Write-Host "Installing Rust GNU toolchain..."
rustup toolchain install stable-x86_64-pc-windows-gnu --profile minimal
rustup default stable-x86_64-pc-windows-gnu

Write-Host "Verifying gcc and rustc..."
gcc --version
rustc --version

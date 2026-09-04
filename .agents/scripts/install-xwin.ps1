$ProgressPreference = 'SilentlyContinue'
$url = 'https://github.com/rust-cross/cargo-xwin/releases/download/v0.23.1/cargo-xwin-v0.23.1.windows-x64.zip'
$dest = Join-Path $env:TEMP 'cargo-xwin.zip'
$targetDir = Join-Path $env:USERPROFILE '.cargo\bin'

Write-Host "Downloading cargo-xwin from $url..."
Invoke-WebRequest -Uri $url -OutFile $dest

if (!(Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

Write-Host "Extracting to $targetDir..."
Expand-Archive -Path $dest -DestinationPath $targetDir -Force
Remove-Item $dest -Force
Write-Host "Successfully installed cargo-xwin!"

$shimsPath = Join-Path $env:LOCALAPPDATA 'mise\shims'
$currentPath = [Environment]::GetEnvironmentVariable('Path', 'User')

if ($currentPath -notlike "*$shimsPath*") {
    [Environment]::SetEnvironmentVariable('Path', "$shimsPath;$currentPath", 'User')
    Write-Host "Added mise shims to User PATH: $shimsPath"
} else {
    Write-Host "mise shims already in User PATH"
}

# Добавление активации в профиль PowerShell
$profileDir = Split-Path $PROFILE
if (!(Test-Path $profileDir)) {
    New-Item -ItemType Directory -Path $profileDir -Force | Out-Null
}
if (!(Test-Path $PROFILE)) {
    New-Item -ItemType File -Path $PROFILE -Force | Out-Null
}

$profileContent = Get-Content -Path $PROFILE -Raw -ErrorAction SilentlyContinue
if ($profileContent -notlike "*mise activate*") {
    Add-Content -Path $PROFILE -Value "`nmise activate pwsh | Out-String | Invoke-Expression"
    Write-Host "Added 'mise activate pwsh' to PowerShell profile: $PROFILE"
} else {
    Write-Host "PowerShell profile already contains mise activate"
}

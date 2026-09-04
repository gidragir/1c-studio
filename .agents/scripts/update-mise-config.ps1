$configDir = Join-Path $env:USERPROFILE '.config\mise'
if (!(Test-Path $configDir)) {
    New-Item -ItemType Directory -Path $configDir -Force | Out-Null
}
$configPath = Join-Path $configDir 'config.toml'

$content = @'
[settings]
auto_install = true
experimental = true
trusted_config_paths = [
    "~/personal",
    "~/projects",
    "d:/personal"
]

[tools]
node = "lts"
pnpm = "latest"
rust = "stable"

[env]
_.path = [
    "~/.cargo/bin",
    "~/.local/share/mise/shims"
]
'@

Set-Content -Path $configPath -Value $content -Encoding UTF8
Write-Host "Updated ~/.config/mise/config.toml successfully!"
Get-Content -Path $configPath

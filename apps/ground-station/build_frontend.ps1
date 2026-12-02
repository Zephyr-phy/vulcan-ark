Set-Location $PSScriptRoot
Set-Location frontend
if (-not (Test-Path 'node_modules')) { npm ci }
npm run build

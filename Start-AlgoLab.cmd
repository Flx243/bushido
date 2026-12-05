@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 20 or newer, then run this file again.
  pause
  exit /b 1
)
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; if (-not $env:GEMINI_API_KEY) { $secret=Read-Host 'Gemini API key (hidden)' -AsSecureString; $env:GEMINI_API_KEY=[System.Net.NetworkCredential]::new('', $secret).Password }; if (-not $env:GEMINI_API_KEY) { Write-Host 'A key is required for the AI chat.'; exit 1 }; node ./server.mjs --open; exit $LASTEXITCODE"
if errorlevel 1 pause

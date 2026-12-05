@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Install Node.js 22 or newer.
 pause
 exit /b 1
)
if not exist .env (
 echo Copy the .env file from your previous working InformaticsDojo folder.
 echo Or copy .env.example to .env and enter your Gemini API key.
 pause
 exit /b 1
)
node --env-file=.env server.mjs --open
pause

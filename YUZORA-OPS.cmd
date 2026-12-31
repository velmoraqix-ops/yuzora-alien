@echo off
setlocal
cd /d "%~dp0"
title YUZORA AI OPERATIONS

if not exist "scripts\operations\menu.mjs" (
  echo ERROR: scripts\operations\menu.mjs not found.
  echo Pastikan file ini dijalankan dari folder project YUZORA-AI.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js tidak ditemukan di PATH.
  echo Install Node.js lalu coba lagi.
  pause
  exit /b 1
)

node "scripts\operations\menu.mjs" %*
set EXITCODE=%ERRORLEVEL%
echo.
if not "%EXITCODE%"=="0" (
  echo YUZORA-OPS selesai dengan error (code %EXITCODE%).
) else (
  echo YUZORA-OPS selesai.
)
pause
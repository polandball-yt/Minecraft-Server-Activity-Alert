@echo off
title Server Activity Alert
cd /d "%~dp0"

echo Current folder:
cd

echo.
where node

if not exist "node_modules\" (
    echo.
    echo Installing required dependencies...
    call npm install
)

echo.
node index.js

echo.
echo Exit code: %errorlevel%
pause

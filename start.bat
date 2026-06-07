@echo off
title NavPahal Website Launcher
echo ============================================================
echo.
echo                 NAVPAHAL PUBLIC SAFETY INITIATIVE
echo                  Official Web Platform Launcher
echo.
echo ============================================================
echo.

:: Ensure we are in the script's directory
cd /d "%~dp0"

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in system PATH.
    echo Please install Node.js from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

:: Install dependencies if node_modules is missing
if not exist node_modules (
    echo [INFO] node_modules folder missing. Installing project dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed. Please check your internet connection.
        pause
        exit /b 1
    )
)

:: Start browser delay in background so dev server has time to bind
echo [INFO] Opening Web Platform in browser...
start http://localhost:3000
start http://localhost:3000/admin

echo.
echo ============================================================
echo  [SUCCESS] Dev Server starting at http://localhost:3000
echo  [ADMIN]   Simulated Admin Console at http://localhost:3000/admin
echo            Passcode: navpahal2026
echo ============================================================
echo.
echo Press Ctrl+C in this window to stop the server.
echo.

:: Launch Next.js dev server
npm run dev

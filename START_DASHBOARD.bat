@echo off
REM Healthcare Dashboard - Windows Quick Start Script
REM This script will install dependencies and start the dashboard

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║     Healthcare Dataset Overview Dashboard - Windows Setup      ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: Node.js is not installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Then restart this script.
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: npm is not installed
    echo.
    pause
    exit /b 1
)

echo ✅ npm found:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies... (this may take 2-5 minutes)
    echo.
    call npm install
    if errorlevel 1 (
        echo ❌ ERROR: Failed to install dependencies
        echo.
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed
    echo.
)

REM Start the development server
echo 🚀 Starting Healthcare Dashboard...
echo.
echo The dashboard will open at: http://localhost:5173/
echo.
echo Press Ctrl+C to stop the server
echo.
pause

call npm run dev

pause

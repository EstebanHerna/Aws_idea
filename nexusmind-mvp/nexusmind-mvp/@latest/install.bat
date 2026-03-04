@echo off
echo ========================================
echo NexusMind MVP - Installation Script
echo ========================================
echo.

echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo Installation failed!
    echo Please check your Node.js installation.
    echo ========================================
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Or simply run: start.bat
echo ========================================
pause

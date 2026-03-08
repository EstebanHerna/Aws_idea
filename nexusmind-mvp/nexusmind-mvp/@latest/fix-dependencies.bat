@echo off
echo ========================================
echo NexusMind - Fixing Dependencies
echo ========================================
echo.

echo Step 1: Removing old node_modules and lock file...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo Done!
echo.

echo Step 2: Installing fresh dependencies...
call npm install
echo.

if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo SUCCESS! Dependencies installed.
    echo ========================================
    echo.
    echo You can now run: npm run dev
    echo.
) else (
    echo ========================================
    echo ERROR: Installation failed
    echo ========================================
    echo.
    echo Try running: npm install --legacy-peer-deps
    echo.
)

pause

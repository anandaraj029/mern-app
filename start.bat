@echo off
echo ========================================
echo   MERN App Startup Script
echo ========================================
echo.

echo Checking if backend is already running on port 5000...
netstat -ano | findstr :5000 > nul
if %errorlevel% equ 0 (
    echo Backend is already running on port 5000
) else (
    echo Starting backend server...
    start "MERN Backend" cmd /k "cd /d %~dp0backend && npm run dev"
    timeout /t 3 /nobreak > nul
)

echo.
echo Checking if frontend is already running on port 5173...
netstat -ano | findstr :5173 > nul
if %errorlevel% equ 0 (
    echo Frontend is already running on port 5173
) else (
    echo Starting frontend server...
    start "MERN Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"
    timeout /t 3 /nobreak > nul
)

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to open the app in browser...
pause > nul

start http://localhost:5173

echo.
echo Done! Check the terminal windows for any errors.
echo.
pause

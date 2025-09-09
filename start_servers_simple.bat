@echo off
setlocal EnableExtensions

echo ==============================================
echo   Restaurant Website - Simple Starter
echo ==============================================
echo.

rem Move to the directory of this script
cd /d "%~dp0"

set BACKEND_PORT=8003
set FRONTEND_PORT=3002

echo Backend port : %BACKEND_PORT%
echo Frontend port: %FRONTEND_PORT%
echo.

rem Start Backend in new window (set working dir via /D to avoid cd issues)
start "Restaurant Backend" /D "%~dp0backend" cmd /k "php artisan serve --port=%BACKEND_PORT%"

rem Start Frontend in new window (set working dir via /D)
start "Restaurant Frontend" /D "%~dp0frontend" cmd /k "npm run dev -- --port %FRONTEND_PORT%"

echo.
echo Backend : http://localhost:%BACKEND_PORT%
echo Frontend: http://localhost:%FRONTEND_PORT%
echo.
echo Press any key to exit this launcher (servers continue in their own windows)...
pause > nul

endlocal



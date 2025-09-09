@echo off
setlocal EnableExtensions

echo ==============================================
echo   Restaurant Website - Start Everything
echo ==============================================
echo.

cd /d "%~dp0"

echo Starting MongoDB manually...
if not exist "%~dp0mongo_data" mkdir "%~dp0mongo_data"

rem Try to find MongoDB installation path
set MONGO_PATH=
for %%i in ("C:\Program Files\MongoDB\Server\*\bin\mongod.exe") do set MONGO_PATH=%%i
if "%MONGO_PATH%"=="" (
  for %%i in ("C:\Program Files (x86)\MongoDB\Server\*\bin\mongod.exe") do set MONGO_PATH=%%i
)

if "%MONGO_PATH%"=="" (
  echo [ERROR] MongoDB not found in standard locations.
  echo Please run MongoDB manually or install it properly.
  echo.
  echo Press any key to continue anyway...
  pause >nul
) else (
  echo Found MongoDB at: %MONGO_PATH%
  echo Starting MongoDB with data directory: %~dp0mongo_data
  start "MongoDB" cmd /k "\"%MONGO_PATH%\" --dbpath \"%~dp0mongo_data\" --bind_ip 127.0.0.1 --port 27017"
  timeout /t 3 >nul
)

echo.
echo Starting Backend Server...
start "Restaurant Backend" /D "%~dp0backend" cmd /k "php artisan serve --port=8003"

echo Starting Frontend Server...
start "Restaurant Frontend" /D "%~dp0frontend" cmd /k "npm run dev -- --port 3002"

echo.
echo Backend : http://localhost:8003
echo Frontend: http://localhost:3002
echo.
echo Press any key to exit this launcher...
pause >nul

endlocal

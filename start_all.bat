@echo off
setlocal EnableExtensions EnableDelayedExpansion

echo ======================================================
echo   Restaurant Website - Start MongoDB + Backend + Frontend
echo ======================================================
echo.

rem Move to the directory of this script
cd /d "%~dp0"

set BACKEND_PORT=8003
set FRONTEND_PORT=3002

echo Using Backend Port   : %BACKEND_PORT%
echo Using Frontend Port  : %FRONTEND_PORT%
echo.

echo === Starting MongoDB ===
rem 1) Prefer Docker if available
where docker >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Docker detected. Trying to start container 'restaurant_mongo'...
  docker start restaurant_mongo >nul 2>&1
  if errorlevel 1 (
    echo   Container not found or not startable. Creating a new one...
    if not exist "%~dp0mongo_data" mkdir "%~dp0mongo_data"
    docker run -d --name restaurant_mongo -p 27017:27017 -v "%~dp0mongo_data":/data/db mongo:6
    if errorlevel 1 (
      echo   [WARN] Docker is available but failed to run MongoDB. Falling back.
      goto :try_mongod
    ) else (
      echo   MongoDB (Docker) container created and started.
      goto :start_apps
    )
  ) else (
    echo   MongoDB (Docker) started or already running.
    goto :start_apps
  )
)

:try_mongod
rem 2) Try local mongod if installed
where mongod >nul 2>&1
if %ERRORLEVEL%==0 (
  if not exist "%~dp0mongo_data" mkdir "%~dp0mongo_data"
  echo Starting local mongod with dbpath "%~dp0mongo_data" ...
  start "MongoDB" /D "%~dp0" cmd /k "mongod --dbpath \"%~dp0mongo_data\" --bind_ip 127.0.0.1 --port 27017"
  goto :start_apps
)

rem 3) Try Windows service (MongoDB Server)
sc query MongoDB >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Starting MongoDB Windows service...
  net start MongoDB
  goto :start_apps
)

echo [ERROR] Could not start MongoDB.
echo Install one of the following and re-run this script:
echo   - Docker Desktop (recommended), or
echo   - MongoDB Community Server (includes mongod), or
echo   - MongoDB Windows Service (MongoDB Server)
echo.
echo Press any key to exit...
pause >nul
goto :end

:start_apps
echo.
echo === Starting Backend & Frontend ===
if not exist backend\ (
  echo [ERROR] backend\ directory not found. Aborting.
  goto :end
)
if not exist frontend\ (
  echo [ERROR] frontend\ directory not found. Aborting.
  goto :end
)

start "Restaurant Backend" /D "%~dp0backend" cmd /k "php artisan serve --port=%BACKEND_PORT%"
start "Restaurant Frontend" /D "%~dp0frontend" cmd /k "npm run dev -- --port %FRONTEND_PORT%"

echo.
echo Backend : http://localhost:%BACKEND_PORT%
echo Frontend: http://localhost:%FRONTEND_PORT%
echo.
echo Press any key to exit this launcher (servers continue in their own windows)...
pause >nul

:end
endlocal



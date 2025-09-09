@echo off
setlocal EnableExtensions

echo ==============================================
echo   Start MongoDB (Docker / mongod / Service)
echo ==============================================
echo.

cd /d "%~dp0"

echo Checking options to start MongoDB...

where docker >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Docker found. Starting container 'restaurant_mongo'...
  docker start restaurant_mongo >nul 2>&1
  if errorlevel 1 (
    echo   Container missing. Creating a new one with local data folder.
    if not exist "%~dp0mongo_data" mkdir "%~dp0mongo_data"
    docker run -d --name restaurant_mongo -p 27017:27017 -v "%~dp0mongo_data":/data/db mongo:6
    if errorlevel 1 (
      echo   [WARN] Failed to run Mongo via Docker.
      goto :try_mongod
    ) else (
      echo   MongoDB (Docker) is running on 127.0.0.1:27017
      goto :done
    )
  ) else (
    echo   MongoDB (Docker) started or already running on 127.0.0.1:27017
    goto :done
  )
)

:try_mongod
where mongod >nul 2>&1
if %ERRORLEVEL%==0 (
  if not exist "%~dp0mongo_data" mkdir "%~dp0mongo_data"
  echo Starting local mongod with dbpath "%~dp0mongo_data" ...
  start "MongoDB" /D "%~dp0" cmd /k "mongod --dbpath \"%~dp0mongo_data\" --bind_ip 127.0.0.1 --port 27017"
  echo   MongoDB started in a new window.
  goto :done
)

sc query MongoDB >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Starting MongoDB Windows service...
  net start MongoDB
  goto :done
)

echo [ERROR] Could not start MongoDB automatically.
echo Install Docker Desktop or MongoDB Community Server and re-run this script.

:done
echo.
echo Press any key to close...
pause >nul
endlocal



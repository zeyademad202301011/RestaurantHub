@echo off
setlocal EnableExtensions EnableDelayedExpansion

echo ======================================================
echo   Starting Restaurant Website (Backend + Frontend)
echo ======================================================
echo.

rem Move to the directory of this script
cd /d "%~dp0"

rem Default ports
set BACKEND_PORT=8003
set FRONTEND_PORT=3002

rem Detect a free backend port starting from %BACKEND_PORT%
for /l %%I in (0,1,20) do (
  set /a CANDIDATE=!BACKEND_PORT!+%%I
  rem Check if candidate port is in use
  rem findstr regex with \> confuses CMD due to > redirection; use literal match instead
  netstat -ano | findstr /c:":!CANDIDATE!" >nul 2>&1
  if errorlevel 1 (
    set BACKEND_PORT=!CANDIDATE!
    goto :found_backend_port
  )
)
:found_backend_port

rem Detect a free frontend port starting from %FRONTEND_PORT%
for /l %%I in (0,1,20) do (
  set /a CANDIDATE=!FRONTEND_PORT!+%%I
  rem findstr regex with \> confuses CMD due to > redirection; use literal match instead
  netstat -ano | findstr /c:":!CANDIDATE!" >nul 2>&1
  if errorlevel 1 (
    set FRONTEND_PORT=!CANDIDATE!
    goto :found_frontend_port
  )
)
:found_frontend_port

echo Using Backend Port   : !BACKEND_PORT!
echo Using Frontend Port  : !FRONTEND_PORT!
echo.

rem Check required tools
where php >nul 2>&1
if errorlevel 1 (
  echo [ERROR] PHP not found on PATH. Please install PHP 8.2+ and re-run.
  goto :end
)

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js not found on PATH. Please install Node 18+ and re-run.
  goto :end
)

where npm >nul 2>&1
if errorlevel 1 (
  echo [ERROR] npm not found on PATH. Please install Node.js (which includes npm) and re-run.
  goto :end
)

rem Optional: composer (only used if vendor is missing)
where composer >nul 2>&1
set HAS_COMPOSER=%ERRORLEVEL%

echo Checking backend dependencies...
pushd backend >nul
if not exist vendor (
  if "!HAS_COMPOSER!"=="0" (
    echo   vendor/ not found. Running "composer install" (this may take a while)...
    call composer install --no-interaction --prefer-dist
  ) else (
    echo   vendor/ not found and Composer is not installed. Please install Composer and run:
    echo     cd backend ^&^& composer install
  )
)

if not exist .env (
  if exist .env.example (
    echo   Creating .env from .env.example and generating APP_KEY...
    copy /y .env.example .env >nul
    call php artisan key:generate --ansi
  ) else (
    echo   [WARN] .env.example not found. Skipping environment setup.
  )
)
popd >nul

echo Checking frontend dependencies...
pushd frontend >nul
if not exist node_modules (
  echo   node_modules/ not found. Running "npm install" (this may take a while)...
  call npm install --no-fund --no-audit
)
popd >nul

echo.
echo Starting Backend Server (Laravel)...
pushd backend >nul
start "Restaurant Backend" cmd /k "php artisan serve --port=!BACKEND_PORT!"
popd >nul

echo Starting Frontend Server (React + Vite)...
pushd frontend >nul
rem Pass port override to Vite even if configured; CLI flag takes precedence
start "Restaurant Frontend" cmd /k "npm run dev -- --port !FRONTEND_PORT!"
popd >nul

echo.
echo Performing health checks (up to 30s)...
where curl >nul 2>&1
if errorlevel 1 (
  echo   curl not found. Skipping health checks.
) else (
  set /a TRY=0
  :wait_backend
  set /a TRY+=1
  curl -fs http://localhost:!BACKEND_PORT!/api/test >nul 2>&1
  if !errorlevel! EQU 0 (
    echo   Backend OK: http://localhost:!BACKEND_PORT!/api/test
  ) else (
    if !TRY! LSS 30 (
      timeout /t 1 >nul
      goto :wait_backend
    ) else (
      echo   [WARN] Backend did not respond on /api/test within 30s
    )
  )

  set /a TRY=0
  :wait_backend_v1
  set /a TRY+=1
  curl -fs http://localhost:!BACKEND_PORT!/api/v1/test >nul 2>&1
  if !errorlevel! EQU 0 (
    echo   Backend V1 OK: http://localhost:!BACKEND_PORT!/api/v1/test
  ) else (
    if !TRY! LSS 30 (
      timeout /t 1 >nul
      goto :wait_backend_v1
    ) else (
      echo   [WARN] Backend V1 did not respond on /api/v1/test within 30s
    )
  )

  set /a TRY=0
  :wait_frontend
  set /a TRY+=1
  curl -fs http://localhost:!FRONTEND_PORT!/ >nul 2>&1
  if !errorlevel! EQU 0 (
    echo   Frontend OK: http://localhost:!FRONTEND_PORT!/
  ) else (
    if !TRY! LSS 30 (
      timeout /t 1 >nul
      goto :wait_frontend
    ) else (
      echo   [WARN] Frontend did not respond on / within 30s
    )
  )
)

echo.
echo Servers are starting...
echo   Backend : http://localhost:!BACKEND_PORT!
echo   Frontend: http://localhost:!FRONTEND_PORT!
echo.
echo Press any key to exit this launcher (servers continue in their windows)...
pause >nul

:end
endlocal
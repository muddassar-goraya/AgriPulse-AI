@echo off
title AgriPulse AI - National Smart Agriculture Ecosystem
color 0A

cd /d "C:\Users\User\AgriPulse_AI"

echo =========================================================================
echo    AgriPulse AI: National Smart Agriculture, Subsidy and Developer Hub
echo    Google Gemini Vision + Edge AI Diagnostics, GIS Telemetry and APIs
echo =========================================================================
echo.

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8080/api/health' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
if %errorlevel% equ 0 (
    echo AgriPulse AI Server is already running on http://localhost:8080
    start "" "http://localhost:8080"
    exit /b 0
)

echo Starting AgriPulse AI Core Server (browser will open automatically when ready)...
if exist "C:\Users\User\AppData\Local\Programs\Python\Python312\python.exe" (
    "C:\Users\User\AppData\Local\Programs\Python\Python312\python.exe" -u "C:\Users\User\AgriPulse_AI\run_server.py" 8080
) else (
    python -u "C:\Users\User\AgriPulse_AI\run_server.py" 8080
)

if errorlevel 1 (
    echo.
    echo [ERROR] Server exited with an error.
    pause
)

@echo off
echo Starting Placement Application...

:: Start Backend
echo Starting Backend Server...
start "Backend Server" cmd /k "cd demo && call run_backend.bat"

:: Start Frontend
echo Starting Frontend Client...
start "Frontend Client" cmd /k "cd Placement-frontend\frontend && npm start"

echo Application execution initiated.
echo Backend: Spring Boot (Likely Port 8080)
echo Frontend: React (Likely Port 3000)
pause

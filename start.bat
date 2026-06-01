@echo off
REM AI Disease Detection System - Start Script for Windows

echo.
echo ============================================
echo AI Disease Detection System
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo Checking model file...
if not exist "backend\model\best_model.h5" (
    echo Error: Model file not found at backend\model\best_model.h5
    echo Please place your best_model.h5 file in the backend\model directory
    pause
    exit /b 1
)

echo.
echo Starting backend server...
start "Disease Detection Backend" cmd /k "cd backend && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak

echo.
echo Starting frontend development server...
start "Disease Detection Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ============================================
echo ✓ Application started!
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo API Docs: http://localhost:8000/docs
echo ============================================
echo.
echo Press any key when done to close all windows...
pause

REM Kill both processes
taskkill /FI "WINDOWTITLE eq Disease Detection Backend*" /T /F
taskkill /FI "WINDOWTITLE eq Disease Detection Frontend*" /T /F

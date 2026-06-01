#!/bin/bash

# AI Disease Detection System - Start Script for Unix/Linux/macOS

echo ""
echo "============================================"
echo "AI Disease Detection System"
echo "============================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    exit 1
fi

# Check model file
if [ ! -f "backend/model/best_model.h5" ]; then
    echo "Error: Model file not found at backend/model/best_model.h5"
    echo "Please place your best_model.h5 file in the backend/model directory"
    exit 1
fi

echo "Checking model file... ✓"
echo ""

# Start backend server
echo "Starting backend server..."
cd backend
python3 -m uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

sleep 3

# Start frontend dev server
echo "Starting frontend development server..."
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "============================================"
echo "✓ Application started!"
echo ""
echo "Backend:  http://localhost:8000"
echo "Frontend: http://localhost:5173"
echo "API Docs: http://localhost:8000/docs"
echo "============================================"
echo ""
echo "Press Ctrl+C to stop all services..."
echo ""

# Wait for user interrupt
wait

# Cleanup
echo ""
echo "Stopping services..."
kill $BACKEND_PID 2>/dev/null
kill $FRONTEND_PID 2>/dev/null
echo "✓ Services stopped"

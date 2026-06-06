@echo off
title Student Result Portal - Start Servers
color 0b

echo ====================================================
echo     🚀 INITIALIZING NEXT-GEN STUDENT PORTAL 🚀
echo ====================================================
echo.

echo Starting Python Backend Server...
start "Backend (Python)" cmd /k "cd backend && python app.py"

echo Starting React Frontend Server...
start "Frontend (Vite)" cmd /k "cd student-performance-frontend && npm run dev"

echo.
echo Waiting for servers to boot up...
:: 3 seconds ka delay taaki server load ho sake
timeout /t 3 /nobreak >nul

echo Opening Browser...
:: Yeh command direct browser open karegi
start http://localhost:5173

echo.
echo ====================================================
echo  ✅ Both servers are running! 
echo  🌐 Your portal is live in your default browser.
echo ====================================================
pause
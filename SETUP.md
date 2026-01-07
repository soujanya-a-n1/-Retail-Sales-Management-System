@echo off
echo ========================================
echo Retail Sales Management System Setup
echo ========================================
echo.

echo Step 1: Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed!
echo.

echo Step 2: Installing frontend dependencies...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed!
echo.

cd ..
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Set up MongoDB (local or Atlas)
echo 2. Create backend\.env file (copy from env.example)
echo 3. Create frontend\.env file (copy from env.example)
echo 4. Run: cd backend ^&^& npm run seed
echo 5. Start backend: cd backend ^&^& npm start
echo 6. Start frontend: cd frontend ^&^& npm run dev
echo.
echo See HOW_TO_RUN.md for detailed instructions!
echo.
pause
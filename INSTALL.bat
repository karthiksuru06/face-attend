@echo off
echo ====================================
echo Face Recognition Attendance System
echo Installation Script
echo ====================================
echo.

echo [1/4] Setting up Backend...
cd backend

echo Creating virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing Python dependencies...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install Python dependencies
    echo Please check if Python is installed correctly
    pause
    exit /b 1
)

echo.
echo [2/4] Backend setup complete!
echo.

cd ..

echo [3/4] Setting up Frontend...
cd frontend

echo Installing Node.js dependencies...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install Node.js dependencies
    echo Please check if Node.js and npm are installed correctly
    pause
    exit /b 1
)

echo.
echo [4/4] Frontend setup complete!
echo.

cd ..

echo ====================================
echo Installation Complete!
echo ====================================
echo.
echo To start the application:
echo.
echo 1. Open a terminal and run:
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
echo.
echo 2. Open another terminal and run:
echo    cd frontend
echo    npm run dev
echo.
echo 3. Open your browser at http://localhost:3000
echo.
echo Press any key to exit...
pause > nul

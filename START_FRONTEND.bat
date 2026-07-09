@echo off
echo ====================================
echo Starting Next.js Frontend Server
echo ====================================
echo.

cd frontend

if not exist "node_modules" (
    echo ERROR: Node modules not found!
    echo Please run INSTALL.bat first
    pause
    exit /b 1
)

echo Starting development server...
echo Application will be available at http://localhost:3000
echo.
echo Press CTRL+C to stop the server
echo.

npm run dev

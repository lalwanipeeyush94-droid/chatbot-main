@echo off
REM Navigate to the project directory
cd /d c:\Users\deepa\OneDrive\Desktop\chatbot-main

REM Run the build
echo Building...
call pnpm run build

REM Check if build succeeded
if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

echo Build complete! Starting server...
REM Start the server in a new window
start cmd /k "cd /d c:\Users\deepa\OneDrive\Desktop\chatbot-main && pnpm start"

REM Wait a few seconds for server to start
timeout /t 5

REM Open Chrome
echo Opening Chrome...
start chrome http://localhost:3000

echo Done! Server is running and Chrome should open.

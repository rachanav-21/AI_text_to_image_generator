@echo off
set "NODE_PATH=C:\Users\ADMIN\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.13.1-win-x64"
set "PATH=%NODE_PATH%;%PATH%"

echo Starting Imagify Application...

:: Start Backend Server in a separate window
start cmd /k "echo Starting Backend Server... && cd server && npm start"

:: Start Frontend Client in a separate window
start cmd /k "echo Starting Frontend Client... && cd client && npm run dev"

echo All components are launching in separate windows.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:4000
pause

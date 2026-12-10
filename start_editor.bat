@echo off
echo Checking and installing required Node.js packages (express, cors)...
call npm install express cors

echo Opening the Kodi NFO Editor in your default browser...
start http://localhost:7852

echo Starting the Node.js server...
node server.js

pause
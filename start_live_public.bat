@echo off
title PMG201c Live Server + Internet Tunnel
echo Dang khoi dong PMG201c Real-Time Server tren cong 3000...
start "PMG201c Local Live Server" cmd /k "cd /d %~dp0 && node dev_server.js"
timeout /t 2 >nul
echo.
echo Dang mo cong Internet cong khai (localhost.run)...
echo Copy link https://... ben duoi de gui cho dien thoai / ban be cung vao hoc!
ssh -o StrictHostKeyChecking=no -R 80:localhost:3000 nokey@localhost.run
pause

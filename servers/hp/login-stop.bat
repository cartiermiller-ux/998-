@echo off
echo 正在关闭所有gameserver进程
taskkill /f /im server_centre.exe
taskkill /f /im server_login.exe
taskkill /f /im server_hall.exe
taskkill /f /im server_hall.exe
taskkill /f /im server_hall.exe 
taskkill /f /im cmd.exe 
echo gameserver.exe 已关闭
pause
@echo off
echo 清除所有 log txt文件，请稍等......
pause
del /f /s /q .\*.log
--del /f /s /q .\*.txt
del /f /s /q .\*.err
del /f /s /q .\*.db

echo 清除文件完成！
echo pause
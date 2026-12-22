@echo off
title PropAnalytics - Frontend Web
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0\frontend-web"
echo ========================================================
echo    DANG KHOI CHAY GIAO DIEN PROPANALYTICS...
echo    Dia chi Web: http://localhost:5173
echo ========================================================
start "" "http://localhost:5173"
call npm run dev
pause

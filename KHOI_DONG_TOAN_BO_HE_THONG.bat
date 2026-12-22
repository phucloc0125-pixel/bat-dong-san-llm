@echo off
chcp 65001 >nul
title KHOI DONG HE THONG PROPANALYTICS AI
cls
echo ======================================================================
echo    HE THONG PHAN TICH DU LIEU BAT DONG SAN - PROPANALYTICS AI
echo ======================================================================
echo.
echo [1/3] Dang khoi dong Backend AI (FastAPI - Port 8000)...
start "PropAnalytics Backend (Port 8000)" cmd /k "cd /d "%~dp0\backend-ai" && call venv\Scripts\activate.bat && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak >nul

echo [2/3] Dang khoi dong Frontend Web (Vite React - Port 5173)...
set "PATH=C:\Program Files\nodejs;%PATH%"
start "PropAnalytics Frontend (Port 5173)" cmd /k "cd /d "%~dp0\frontend-web" && set "PATH=C:\Program Files\nodejs;%PATH%" && npm run dev"

timeout /t 2 /nobreak >nul

echo [3/3] Dang mo trinh duyet vao he thong...
start "" "http://localhost:5173"

echo.
echo ======================================================================
echo    DA KHOI DONG THANH CONG!
echo    - Trang chu: http://localhost:5173
echo    - Tai khoan: phucloc@realestate.ai
echo    - Mat khau:  123456
echo.
echo    Luu y: Giu 2 cua so Backend va Frontend dang mo trong suot qua trinh su dung.
echo    Khi nao khong dung nua thi chi can dong 2 cua so do lai.
echo ======================================================================
echo.
pause

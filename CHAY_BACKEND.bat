@echo off
title PropAnalytics - Backend Server
cd /d "%~dp0\backend-ai"
call venv\Scripts\activate.bat
echo ========================================================
echo    PROPANALYTICS BACKEND DANG HOAT DONG...
echo    API Docs: http://localhost:8000/docs
echo    (Vui long giu nguyen cua so nay khi su dung)
echo ========================================================
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
pause

# Script khoi chay he thong PropAnalytics trong VS Code
$Root = $PSScriptRoot
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "    KHOI DONG PROPANALYTICS AI TREN VS CODE" -ForegroundColor Cyan
Write-Host "=================================================================" -ForegroundColor Cyan

# 1. Bat Backend AI (Port 8000)
Write-Host "`n[1/3] Dang khoi dong Backend AI (FastAPI - Port 8000)..." -ForegroundColor Yellow
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", "cd /d `"$Root\backend-ai`" && call venv\Scripts\activate.bat && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000" -WindowStyle Normal

Start-Sleep -Seconds 3

# 2. Mo trinh duyet
Write-Host "[2/3] Mo trinh duyet http://localhost:5173..." -ForegroundColor Cyan
Start-Process "http://localhost:5173"

# 3. Chay Frontend Web (Port 5173) ngay tai Terminal hien tai
Write-Host "[3/3] Dang chay Frontend Web (Vite React - Port 5173)..." -ForegroundColor Green
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Set-Location -Path "$Root\frontend-web"
npm run dev

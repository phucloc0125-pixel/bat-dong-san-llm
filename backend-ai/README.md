# 🏢 AI Agent Phân Tích Mạng Xã Hội Bất Động Sản - Backend

## 📌 Hướng dẫn chạy Backend trên VS Code

### 1. Chuẩn bị môi trường Python
Mở Terminal trong VS Code tại thư mục `backend-ai`:
```bash
python -m venv venv
# Windows:
.\venv\Scripts\Activate.ps1
# Mac/Linux:
source venv/bin/activate
```

### 2. Cài đặt thư viện
```bash
pip install -r requirements.txt
```

### 3. Khởi chạy Server
```bash
uvicorn app.main:app --reload --port 8000
```
- API Docs tương tác: `http://localhost:8000/docs`
- Tài khoản Admin mặc định:
  - **Email**: `admin@realestate.ai`
  - **Mật khẩu**: `Admin@123456`

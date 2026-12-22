# 🏢 HỆ THỐNG AI AGENT PHÂN TÍCH DỮ LIỆU MẠNG XÃ HỘI CHO DOANH NGHIỆP BẤT ĐỘNG SẢN

> **Đồ án chuyên ngành Công nghệ Thông tin**  
> **Kiến trúc:** Clean Architecture & Tách biệt hoàn toàn Frontend / Backend  
> **Môi trường khuyến nghị:** Visual Studio Code (VS Code)

---

## 🏗️ 1. Cấu Trúc Toàn Bộ Dự Án

```
real-estate-ai-analytics/
├── backend-ai/                  # Python FastAPI & AI Processing
│   ├── app/
│   │   ├── config.py            # Quản lý cấu hình & biến môi trường
│   │   ├── main.py              # Điểm khởi chạy FastAPI, CORS & Seeding
│   │   ├── database/            # Tầng truy xuất CSDL (SQLAlchemy Async)
│   │   ├── models/              # Định nghĩa bảng User, Analysis, AnalysisPost
│   │   ├── schemas/             # Pydantic Schemas validation request/response
│   │   ├── middleware/          # JWT Verification & Phân quyền Admin/Enterprise
│   │   ├── services/            # Logic AI, Crawler, Sentiment, Insights & Export
│   │   │   ├── auth_service.py
│   │   │   ├── crawler_service.py   # Thu thập & sinh dữ liệu mạng xã hội
│   │   │   ├── sentiment_service.py # NLP VADER + Rule-based BĐS Việt Nam
│   │   │   ├── insight_service.py   # AI Agent tổng hợp nhận định & cảnh báo
│   │   │   └── export_service.py    # Xuất báo cáo PDF & Excel chuyên nghiệp
│   │   └── routers/             # API Endpoints RESTful & WebSocket
│   ├── requirements.txt         # Thư viện Backend cần cài đặt
│   └── README.md
│
└── frontend-web/                # React 18 + Vite + TypeScript + Tailwind CSS
    ├── src/
    │   ├── api/                 # Axios Client & Interceptors tự động gắn JWT
    │   ├── contexts/            # Quản lý State xác thực (AuthContext)
    │   ├── components/
    │   │   ├── layout/          # Sidebar, Header, Layout chuẩn dashboard
    │   │   ├── charts/          # Trực quan hóa: Sentiment Pie, Trendline, Bar, Word Cloud
    │   │   └── ui/              # LoadingSpinner, ProgressBar, StatCard
    │   ├── pages/               # Login, Register, Dashboard, NewAnalysis, Detail, History, Admin
    │   ├── types/               # TypeScript Definitions
    │   ├── App.tsx              # Router & Protected/Admin Routes
    │   └── main.tsx
    ├── package.json
    └── README.md
```

---

## 🚀 2. Hướng Dẫn Chạy Dự Án Bằng VS Code

### 🔹 Bước 1: Mở Project trong VS Code
Mở VS Code và chọn **File** -> **Open Folder** -> chọn thư mục:
`C:\Users\JWOS\.gemini\antigravity\scratch\real-estate-ai-analytics`

---

### 🔹 Bước 2: Chạy Backend (Terminal 1 trong VS Code)
1. Mở Terminal mới trong VS Code (`Ctrl + ~` hoặc `Terminal` -> `New Terminal`).
2. Di chuyển vào thư mục backend và tạo môi trường ảo:
   ```powershell
   cd backend-ai
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Cài đặt các thư viện:
   ```powershell
   pip install -r requirements.txt
   ```
4. Khởi chạy Backend Server:
   ```powershell
   uvicorn app.main:app --reload --port 8000
   ```
   > 🌐 **Backend URL:** `http://localhost:8000`  
   > 📚 **Tài liệu Swagger API tương tác:** `http://localhost:8000/docs`

---

### 🔹 Bước 3: Chạy Frontend (Terminal 2 trong VS Code)
1. Mở thêm 1 tab Terminal mới trong VS Code (nhấn dấu `+` ở góc panel Terminal).
2. Di chuyển vào thư mục frontend:
   ```powershell
   cd frontend-web
   npm install
   npm run dev
   ```
   > 💻 **Giao diện Web:** `http://localhost:5173`

---

## 🔑 3. Tài Khoản Đăng Nhập Mặc Định

Hệ thống đã tự động tạo tài khoản Quản trị viên (Admin) sẵn trong cơ sở dữ liệu:
- **Tài khoản Admin:** `admin@realestate.ai`
- **Mật khẩu:** `Admin@123456`

*(Bạn cũng có thể tự bấm **Đăng ký tài khoản** trên giao diện Web với vai trò Doanh nghiệp BĐS)*

---

## 🌟 4. Các Tính Năng Đạt Chuẩn Đồ Án Chuyên Ngành

1. **Authentication & Authorization:** Phân quyền chặt chẽ giữa Quản trị viên hệ thống (Admin) và Doanh nghiệp (Enterprise).
2. **Data Collection Agent:** Thu thập dữ liệu đa kênh (Facebook, Twitter/X, Diễn đàn BĐS) theo từ khóa dự án.
3. **Data Visualization Dashboard:**
   - **Sentiment Analysis:** Tỷ lệ Tích cực / Tiêu cực / Trung lập bằng biểu đồ Donut/Pie.
   - **Word Cloud:** Đám mây từ vựng các chủ đề được thảo luận nhiều nhất (tiến độ, pháp lý, sổ đỏ, thấm dột, v.v.).
   - **Trendline:** Xu hướng cảm xúc theo mốc thời gian 30 ngày.
   - **Platform Distribution:** So sánh lượng thảo luận giữa các nền tảng.
4. **AI Insights & Recommendations:** AI Agent tự động viết báo cáo tóm tắt, phát hiện nguy cơ khủng hoảng truyền thông (>40% tiêu cực) và đề xuất phương án xử lý cụ thể cho doanh nghiệp.
5. **Xuất Báo Cáo:** 1-Click xuất file **PDF báo cáo tổng hợp** hoặc file **Excel danh sách bài đăng chi tiết**.

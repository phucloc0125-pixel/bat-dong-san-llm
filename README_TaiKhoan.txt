========================================================================
HƯỚNG DẪN CHẠY HỆ THỐNG & TÀI KHOẢN ĐĂNG NHẬP - BẤT ĐỘNG SẢN LLM
========================================================================

1. TÀI KHOẢN ĐĂNG NHẬP MẪU (ĐÃ KHỞI TẠO SẴN TRONG DATABASE):
   +----------------------------------+----------+------------+-----------------------------+
   | Email đăng nhập                  | Mật khẩu | Vai trò    | Đơn vị / Ghi chú            |
   +----------------------------------+----------+------------+-----------------------------+
   | phucloc@realestate.ai            | 123456   | ADMIN      | Tập Đoàn BĐS Phúc Lộc       |
   | admin@realestate.ai              | 123456   | ADMIN      | Quản trị hệ thống           |
   | thanhlong12@gmail.com            | 123456   | SALE       | Chuyên viên Sale / Tư vấn   |
   | quangminh13@gmail.com            | 123456   | SALE       | Chuyên viên Sale / Tư vấn   |
   +----------------------------------+----------+------------+-----------------------------+
   * Lưu ý: Tài khoản ADMIN có quyền vào trang Quản Lý Tài Khoản (/admin) để xem mật khẩu,
     đặt lại mật khẩu, khóa/mở tài khoản và phân quyền Set Role (ADMIN, MANAGER, SALE, ENTERPRISE, USER).

2. YÊU CẦU MÔI TRƯỜNG CÀI ĐẶT:
   - Python >= 3.10
   - Node.js >= 18.x & npm

3. HƯỚNG DẪN GIẢI NÉN & CHẠY SOURCE CODE:
   Bước 1: Giải nén SourceCode_Full.zip vào một thư mục trên máy.
   Bước 2: Cấu hình & chạy Backend FastAPI (Cổng 8000):
     cd backend-ai
     python -m venv venv
     .\venv\Scripts\activate        (Windows)
     pip install -r requirements.txt
     copy .env.example .env            (Điền Token Telegram / Facebook nếu test webhook thật)
     uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

   Bước 3: Cấu hình & chạy Frontend React + Vite (Cổng 5173):
     cd frontend-web
     npm install
     npm run dev

   Bước 4: Mở trình duyệt truy cập http://localhost:5173 và đăng nhập bằng tài khoản ADMIN ở trên.
   * Tài liệu API Swagger UI tự động tại: http://localhost:8000/docs

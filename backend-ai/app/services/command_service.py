from __future__ import annotations

from typing import Optional, Tuple
from app.models.zalo import DepartmentType

MENU_TEXT = (
    "🌟 <b>KÊNH TƯ VẤN BẤT ĐỘNG SẢN PHÚC LỘC LAND</b> 🌟\n"
    "<i>(Hệ thống Trợ lý AI PropAnalytics hỗ trợ 24/7)</i>\n\n"
    "📋 <b>DANH MỤC LỆNH HỖ TRỢ TRẢ LỜI NHANH:</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "1️⃣ /vinhomes - Bảng giá căn hộ Vinhomes Grand Park\n"
    "2️⃣ /masteri - Bảng giá căn hộ cao cấp Masteri Centre Point\n"
    "3️⃣ /globalcity - Dự án khu đô thị The Global City\n"
    "4️⃣ /nhamau - Đăng ký đặt lịch tham quan nhà mẫu thực tế\n"
    "5️⃣ /chinhsach - Chính sách vay ngân hàng 0% lãi suất\n"
    "6️⃣ /hotro - Kết nối trực tiếp chuyên viên Sale BĐS\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "👉 <i>Bạn có thể bấm trực tiếp vào các lệnh (/...) ở trên hoặc gõ số [1, 2, 3, 4, 5, 6] nhé!</i>"
)

VINHOMES_TEXT = (
    "🏢 <b>BẢNG GIÁ DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "• <b>Căn Studio (30 - 35m²):</b> 1.6 - 2.1 tỷ\n"
    "• <b>Căn 1PN+1 (46 - 51m²):</b> 2.3 - 2.8 tỷ\n"
    "• <b>Căn 2PN - 2WC (59 - 70m²):</b> 2.9 - 3.8 tỷ\n"
    "• <b>Căn 3PN (81 - 108m²):</b> 4.2 - 6.5 tỷ\n"
    "• <b>Nhà phố / Biệt thự The Manhattan:</b> 18 - 45 tỷ\n\n"
    "✨ <b>Tiện ích:</b> Đại công viên 36ha, Vincom Mega Mall, VinBus điện, Bệnh viện Vinmec, Trường học Vinschool.\n\n"
    "👉 Gõ /nhamau để đăng ký xem nhà mẫu hoặc /chinhsach để xem gói vay 0%."
)

MASTERI_TEXT = (
    "💎 <b>BẢNG GIÁ MASTERI CENTRE POINT (Compound cao cấp nhất):</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "• <b>1PN (50 - 55m²):</b> 3.2 - 3.8 tỷ\n"
    "• <b>2PN (68 - 77m²):</b> 4.3 - 5.5 tỷ\n"
    "• <b>3PN (95 - 100m²):</b> 6.2 - 8.2 tỷ\n"
    "• <b>Duplex sân vườn / Penthouse:</b> từ 12 tỷ\n\n"
    "✨ <b>Điểm nổi bật:</b> Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler/Hafele. Khu compound an ninh 3 lớp biệt lập cao cấp.\n\n"
    "👉 Gõ /nhamau để đăng ký xe đưa đón tham quan nhà mẫu!"
)

GLOBALCITY_TEXT = (
    "🏙️ <b>DỰ ÁN THE GLOBAL CITY (Masterise Homes - Trung tâm mới TP.HCM):</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "• <b>Nhà phố thương mại SOHO (5 tầng):</b> 38 - 55 tỷ\n"
    "• <b>Căn hộ cao cấp Masterise:</b> Dự kiến từ 110 triệu/m²\n"
    "• <b>Tiện ích quốc tế:</b> Kênh đào nhạc nước lớn nhất Đông Nam Á, TTTM 123.000m².\n\n"
    "👉 Gõ /hotro để nhận trọn bộ tài liệu thiết kế & chính sách booking đợt 1."
)

NHAMAU_TEXT = (
    "🚗 <b>ĐĂNG KÝ THAM QUAN NHÀ MẪU THỰC TẾ:</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "• <b>Thời gian mở cửa:</b> 08:30 - 18:30 (Tất cả các ngày trong tuần)\n"
    "• <b>Địa điểm:</b> Sales Gallery Vinhomes & Masterise Homes\n"
    "• <b>Dịch vụ:</b> Có xe điện đưa đón tận nơi trong đại đô thị.\n\n"
    "👉 Quý khách vui lòng để lại [Họ Tên + Số Điện Thoại] hoặc thời gian dự kiến xem, chuyên viên phụ trách sẽ liên hệ xác nhận và đón tiếp chu đáo ạ!"
)

CHINHSACH_TEXT = (
    "💳 <b>CHÍNH SÁCH THANH TOÁN & GÓI VAY NGÂN HÀNG:</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "• <b>Hỗ trợ vay ngân hàng:</b> 70% - 80% giá trị căn hộ\n"
    "• <b>Ân hạn nợ gốc & Lãi suất 0%:</b> Lên đến 24 - 36 tháng\n"
    "• <b>Vốn tự có ban đầu:</b> Chỉ cần chuẩn bị từ 15% - 20%\n"
    "• <b>Chiết khấu thanh toán sớm:</b> 6% - 10%\n"
    "• Tặng gói nội thất / Voucher VinFast lên đến 200 triệu đồng.\n\n"
    "👉 Gõ /hotro để gặp chuyên viên tính bảng dòng tiền chi tiết theo thu nhập!"
)

HOTRO_TEXT = (
    "👨‍💼 <b>KẾT NỐI CHUYÊN VIÊN TƯ VẤN BĐS:</b>\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "Dạ em là Lộc - Chuyên viên tư vấn giỏ hàng BĐS Phúc Lộc Land.\n"
    "Hệ thống đã kết nối trực tiếp cuộc hội thoại này tới <b>Phòng Môi Giới & Sale</b>!\n\n"
    "📞 <b>Hotline / Zalo hỗ trợ nhanh:</b> 0346 611 687\n"
    "Anh/Chị cần tư vấn căn hộ tầm tài chính bao nhiêu, em gửi bảng hàng quỹ căn đẹp nhất qua nhé!"
)


def match_command_response(text: str) -> Optional[Tuple[str, str, DepartmentType]]:
    """
    Kiểm tra tin nhắn xem có khớp với các lệnh hoặc từ khóa nhanh không:
    Trả về: (câu_trả_lời, tên_dự_án, phòng_ban_tiếp_nhận)
    Nếu không phải lệnh đặc biệt, trả về None để chuyển cho AI Inquiry thông thường.
    """
    clean = text.lower().strip()
    
    # Loại bỏ emoji phổ biến và ký tự thừa để bắt chính xác từ khóa
    for ch in ["🏢", "💎", "🏙️", "🚗", "💳", "👨‍💼", "🌟", "👉", "✨", "📍", "📜", "•", "-", ":", "[", "]"]:
        clean = clean.replace(ch, " ")
    clean = " ".join(clean.split())

    # 1. Vinhomes Grand Park (Ưu tiên kiểm tra trước nếu có chữ vinhomes kèm bảng giá)
    if "vinhomes" in clean or "/vinhomes" in clean or clean in ["1", "vin", "grand park"]:
        return VINHOMES_TEXT, "Vinhomes Grand Park", DepartmentType.CONSULTATION

    # 2. Masteri Centre Point
    if "masteri" in clean or "/masteri" in clean or clean in ["2", "mcp"]:
        return MASTERI_TEXT, "Masteri Centre Point", DepartmentType.CONSULTATION

    # 3. The Global City
    if "global" in clean or "/globalcity" in clean or clean in ["3", "soho"]:
        return GLOBALCITY_TEXT, "The Global City", DepartmentType.CONSULTATION

    # 4. Nhà mẫu & Tham quan thực tế
    if any(k in clean for k in ["nhà mẫu", "nha mau", "xem nhà", "tham quan", "/nhamau", "4"]):
        return NHAMAU_TEXT, "Vinhomes Grand Park", DepartmentType.SALES

    # 5. Chính sách & Gói vay ngân hàng
    if any(k in clean for k in ["chính sách", "chinh sach", "vay", "lãi suất", "ngân hàng", "ưu đãi", "/chinhsach", "5"]):
        return CHINHSACH_TEXT, "Chính Sách Vay", DepartmentType.ACCOUNTING

    # 6. Gặp Sale / Chuyên viên tư vấn
    if any(k in clean for k in ["hỗ trợ", "ho tro", "gặp sale", "gap sale", "nhân viên", "tư vấn viên", "môi giới", "chuyên viên", "/hotro", "/sale", "6"]):
        return HOTRO_TEXT, "Hỗ Trợ Trực Tiếp", DepartmentType.SALES

    # 7. Menu & Bắt đầu
    if any(k in clean for k in ["/start", "/menu", "menu", "/help", "help", "trợ giúp", "bắt đầu", "danh mục"]) or clean in ["bảng giá", "giá"]:
        return MENU_TEXT, "Chung", DepartmentType.CONSULTATION

    return None

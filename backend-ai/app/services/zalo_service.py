from __future__ import annotations

from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session

from app.models.zalo import (
    Department,
    DepartmentType,
    ZaloCustomer,
    LeadStatus,
    ZaloConversation,
    ZaloMessage,
    ZaloAutoReply,
)


def seed_zalo_data(db: Session):
    """Khởi tạo dữ liệu mẫu phòng ban và Bot Zalo OA cho Doanh Nghiệp BĐS."""
    if db.query(Department).count() > 0:
        return

    now = datetime.now(timezone.utc)

    # 1. 5 Phòng ban chuyên môn Bất Động Sản
    depts_data = [
        {"name": "Phòng Giám Đốc", "type": DepartmentType.DIRECTOR, "color": "#6366f1", "description": "Giám sát tổng thể hoạt động kinh doanh, nhân sự và báo cáo doanh thu"},
        {"name": "Phòng Tư Vấn AI BĐS", "type": DepartmentType.CONSULTATION, "color": "#ec4899", "description": "Cửa ngõ tiếp nhận tin nhắn Zalo 24/7, AI tự động tra cứu giá căn hộ và dự án"},
        {"name": "Phòng Môi Giới & Sale", "type": DepartmentType.SALES, "color": "#3b82f6", "description": "Tiếp nhận lead khách hàng tiềm năng, book lịch đi xem nhà mẫu và chốt cọc"},
        {"name": "Phòng Kế Toán Giao Dịch", "type": DepartmentType.ACCOUNTING, "color": "#10b981", "description": "Quản lý phiếu thu cọc, hợp đồng mua bán BĐS, hoa hồng môi giới"},
        {"name": "Phòng Phân Tích Dữ Liệu", "type": DepartmentType.MARKET_ANALYSIS, "color": "#8b5cf6", "description": "Radar theo dõi sắc thái dư luận mạng xã hội và phân tích đối thủ cạnh tranh"},
    ]

    dept_map = {}
    for d in depts_data:
        dept = Department(**d, is_active=True)
        db.add(dept)
        db.flush()
        dept_map[dept.type] = dept

    # 2. Quy tắc trả lời tự động Zalo Bất Động Sản
    replies_data = [
        {
            "keyword": "giá",
            "related_project": "Vinhomes Grand Park",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 20,
            "response_text": """🏢 BẢNG GIÁ THAM KHẢO DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):
• Căn Studio (30 - 35m²): Từ 1.4 - 1.8 tỷ
• Căn 1PN+1 (47 - 52m²): Từ 2.1 - 2.6 tỷ
• Căn 2PN (59 - 70m²): Từ 2.8 - 3.7 tỷ
• Căn 3PN (81 - 108m²): Từ 4.2 - 6.5 tỷ
👉 Chính sách ưu đãi tháng này: Tặng gói nội thất lên đến 150 triệu, ngân hàng hỗ trợ vay 70%, ân hạn nợ gốc 24 tháng! Anh/Chị quan tâm phân khu Origami hay Beverly ạ?"""
        },
        {
            "keyword": "bảng giá",
            "related_project": "Masteri Centre Point",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 25,
            "response_text": """🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?"""
        },
        {
            "keyword": "vị trí",
            "related_project": "The Global City",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 15,
            "response_text": """📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?"""
        },
        {
            "keyword": "pháp lý",
            "related_project": "Chung",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 18,
            "response_text": """📜 THÔNG TIN PHÁP LÝ DỰ ÁN:
1. Đã có quy hoạch 1/500, giấy phép xây dựng đầy đủ được Sở Xây Dựng TP.HCM phê duyệt.
2. Các phân khu bàn giao (Rainbow, Origami) đã có cư dân nhận Sổ Hồng lâu dài.
3. Hợp đồng mua bán ký trực tiếp với Chủ đầu tư, có bảo lãnh tài chính từ ngân hàng Techcombank / Vietcombank.
Anh/Chị có thể yên tâm tuyệt đối về mặt pháp lý sở hữu ạ!"""
        },
        {
            "keyword": "sổ đỏ",
            "related_project": "Đất nền Long Thành / Nhơn Trạch",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 18,
            "response_text": """📄 PHÁP LÝ SỔ ĐỎ ĐẤT NỀN:
Tất cả các lô đất nền công ty đang phân phối tại Long Thành - Đồng Nai đều đã có SỔ ĐỎ RIÊNG TỪNG NỀN, thổ cư 100%, công chứng sang tên ngay trong ngày.
Hạ tầng đường nhựa 12m, điện âm, nước máy đã hoàn thiện sẵn sàng xây dựng!"""
        },
        {
            "keyword": "tiện ích",
            "related_project": "Vinhomes Grand Park",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 12,
            "response_text": """🌳 HỆ SINH THÁI TIỆN ÍCH ALL-IN-ONE:
• Đại công viên ánh sáng 36ha quy mô hàng đầu Đông Nam Á
• Trung tâm thương mại Vincom Mega Mall lớn nhất miền Nam
• Hệ thống giáo dục liên cấp Vinschool chuẩn quốc tế
• Bệnh viện đa khoa quốc tế Vinmec
• Xe buýt điện thông minh VinBus kết nối vào trung tâm Q1, Q3 miễn phí cho cư dân."""
        },
        {
            "keyword": "xem nhà",
            "related_project": "Chung",
            "target_department": DepartmentType.SALES,
            "priority": 30,
            "response_text": """🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!"""
        },
        {
            "keyword": "nhà mẫu",
            "related_project": "Chung",
            "target_department": DepartmentType.SALES,
            "priority": 28,
            "response_text": """🏠 Khu nhà mẫu hiện đang mở cửa đón khách tại tầng 3 Vincom Mega Mall Thảo Điền (hoặc trực tiếp tại công trường dự án).
Anh/Chị cho em xin số điện thoại để chuyên viên Sale gửi thẻ khách VIP vào xem nhé!"""
        },
        {
            "keyword": "đặt cọc",
            "related_project": "Chung",
            "target_department": DepartmentType.ACCOUNTING,
            "priority": 35,
            "response_text": """📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi giới được ủy quyền chính thức từ CĐT.
3. Phòng Kế Toán sẽ xuất Phiếu Thu & Biên Nhận Cọc điện tử gửi qua Zalo cho Anh/Chị trong vòng 10 phút.
Anh/Chị gửi em thông tin CMND/CCCD để lên phiếu cọc nhé!"""
        },
        {
            "keyword": "vay",
            "related_project": "Chung",
            "target_department": DepartmentType.SALES,
            "priority": 16,
            "response_text": """🏦 GÓI HỖ TRỢ VAY NGÂN HÀNG:
• Tỷ lệ vay tối đa: 70% - 80% giá trị căn hộ
• Lãi suất ưu đãi: 0% trong 24 tháng đầu
• Ân hạn không trả nợ gốc suốt 2 năm
• Thời gian vay linh hoạt lên tới 35 năm. Chỉ cần có trước khoảng 600 - 800 triệu là đã có thể ký HĐMB nhận nhà ở ngay!"""
        },
        {
            "keyword": "xin chào",
            "related_project": "Chung",
            "target_department": DepartmentType.CONSULTATION,
            "priority": 5,
            "response_text": """Dạ PropAnalytics AI xin chào Quý Khách! Em là trợ lý ảo hỗ trợ thông tin Bất Động Sản 24/7.
Anh/Chị đang quan tâm đến dự án nào ạ?
1. Vinhomes Grand Park (Căn hộ & Nhà phố)
2. Masteri Centre Point (Căn hộ cao cấp)
3. The Global City (Khu đô thị biểu tượng)
4. Đất nền Long Thành (Đón sóng sân bay)"""
        },
    ]

    for r_data in replies_data:
        ar = ZaloAutoReply(**r_data, is_active=True, trigger_count=18)
        db.add(ar)

    db.commit()
    print("✅ Đã khởi tạo dữ liệu mẫu Trợ lý Zalo OA BĐS & Phòng ban!")


def process_zalo_inquiry(
    db: Session,
    zalo_id: str,
    display_name: str,
    message_text: str,
    channel: str = "ZALO",
    phone: Optional[str] = None,
):
    """
    Xử lý tin nhắn của khách hàng hỏi về Bất Động Sản từ đa kênh: TikTok, Facebook, Zalo.
    AI tự động quét từ khóa BĐS ➔ Trả lời giá, pháp lý, tiện ích ➔ Tự động phân luồng phòng ban.
    """
    now = datetime.now(timezone.utc)
    text_lower = message_text.lower().strip()
    norm_channel = (channel or "ZALO").upper()

    # 1. Tìm hoặc tạo khách hàng
    customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == zalo_id).first()
    
    # Xác định avatar mặc định theo kênh / tài khoản thật
    default_avatar = None
    if "facebook" in norm_channel.lower() or "fb" in zalo_id.lower():
        default_avatar = "http://localhost:8000/static/avatars/facebook_lhpl.jpg"
    elif "tiktok" in norm_channel.lower() or "tiktok" in zalo_id.lower():
        default_avatar = "http://localhost:8000/static/avatars/tiktok_iplok180.jpg"
    else:
        default_avatar = "http://localhost:8000/static/avatars/zalo_lhpl.jpg"

    if not customer:
        # Nhận diện dự án từ nội dung tin nhắn
        proj = "Vinhomes Grand Park"
        if "masteri" in text_lower:
            proj = "Masteri Centre Point"
        elif "global" in text_lower:
            proj = "The Global City"
        elif "đất nền" in text_lower or "long thành" in text_lower:
            proj = "Đất nền Long Thành"

        # Lấy phòng Tư Vấn mặc định
        consult_dept = db.query(Department).filter(Department.type == DepartmentType.CONSULTATION).first()

        customer = ZaloCustomer(
            zalo_id=zalo_id,
            display_name=display_name or "Khách hàng MXH",
            phone=phone or "0346611687",
            avatar_url=default_avatar,
            interested_project=proj,
            channel=norm_channel,
            status=LeadStatus.NEW_LEAD,
            department_id=consult_dept.id if consult_dept else None,
            created_at=now,
        )
        db.add(customer)
        db.flush()
    else:
        customer.channel = norm_channel
        if phone:
            customer.phone = phone
        if not customer.avatar_url:
            customer.avatar_url = default_avatar

    # 2. Tìm hoặc tạo cuộc hội thoại
    conv = (
        db.query(ZaloConversation)
        .filter(ZaloConversation.customer_id == customer.id, ZaloConversation.status == "OPEN")
        .first()
    )
    if not conv:
        conv = ZaloConversation(
            customer_id=customer.id,
            department_id=customer.department_id,
            channel=norm_channel,
            is_bot_handling=True,
            last_message=message_text,
            last_message_at=now,
            unread_count=1,
            status="OPEN",
            created_at=now,
        )
        db.add(conv)
        db.flush()
    else:
        conv.channel = norm_channel

    # Lưu tin nhắn của Khách
    db.add(ZaloMessage(
        conversation_id=conv.id,
        sender_type="CUSTOMER",
        sender_name=customer.display_name,
        content=message_text,
        created_at=now,
    ))

    # 3. AI Khớp từ khóa Bất Động Sản
    replies = (
        db.query(ZaloAutoReply)
        .filter(ZaloAutoReply.is_active == True)
        .order_by(ZaloAutoReply.priority.desc())
        .all()
    )

    matched_rule = None
    for r in replies:
        if r.keyword.lower() in text_lower:
            matched_rule = r
            break

    if matched_rule:
        matched_rule.trigger_count += 1
        bot_response = matched_rule.response_text
        target_dept_type = matched_rule.target_department
    else:
        target_dept_type = DepartmentType.CONSULTATION
        bot_response = f"Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án {customer.interested_project}! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!"

    # 4. Tự động điều phối phòng ban theo từ khóa
    target_dept = db.query(Department).filter(Department.type == target_dept_type).first()
    if target_dept:
        conv.department_id = target_dept.id
        customer.department_id = target_dept.id
        if target_dept_type in [DepartmentType.SALES, DepartmentType.ACCOUNTING]:
            customer.status = LeadStatus.CONSULTING

    # Lưu tin nhắn của Bot
    db.add(ZaloMessage(
        conversation_id=conv.id,
        sender_type="BOT",
        sender_name="AI PropAnalytics Bot",
        content=bot_response,
        created_at=now + timedelta(seconds=1),
    ))

    conv.last_message = bot_response[:200]
    conv.last_message_at = now + timedelta(seconds=1)

    db.commit()

    return {
        "bot_reply": bot_response,
        "department_name": target_dept.name if target_dept else "Phòng Tư Vấn",
        "conversation_id": conv.id,
        "channel": norm_channel,
        "customer_name": customer.display_name,
    }


def seed_or_refresh_3_social_accounts(db: Session):
    """
    Khởi tạo và đảm bảo duy nhất 3 tài khoản THẬT:
    1. Facebook: Lê Hoàng Phúc Lộc (0346611687)
    2. TikTok: iplok180 (0346611687)
    3. Zalo: Lê Hoàng Phúc Lộc (0346611687)
    """
    REAL_ACCOUNTS_DEF = [
        {
            "channel": "FACEBOOK",
            "zalo_id": "fb_lehoanphucloc_real",
            "name": "Lê Hoàng Phúc Lộc",
            "phone": "0346611687",
            "avatar_url": "http://localhost:8000/static/avatars/facebook_lhpl.jpg",
            "project": "Vinhomes Grand Park, Masteri Centre Point",
            "message": "Em ơi anh thấy bài quảng cáo trên Facebook dự án Vinhomes Grand Park, gửi bảng giá 2PN cho anh nhé!",
        },
        {
            "channel": "TIKTOK",
            "zalo_id": "tiktok_iplok180_real",
            "name": "iplok180",
            "phone": "0346611687",
            "avatar_url": "http://localhost:8000/static/avatars/tiktok_iplok180.jpg",
            "project": "Masteri Centre Point",
            "message": "Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?",
        },
        {
            "channel": "ZALO",
            "zalo_id": "zalo_lehoanphucloc_real",
            "name": "Lê Hoàng Phúc Lộc",
            "phone": "0346611687",
            "avatar_url": "http://localhost:8000/static/avatars/zalo_lhpl.jpg",
            "project": "The Global City",
            "message": "Chào bạn, mình quan tâm căn hộ The Global City, hướng dẫn mình quy trình đặt cọc giữ chỗ nhé!",
        },
    ]

    # Xóa các tài khoản mock cũ nếu có sót lại
    valid_ids = {a["zalo_id"] for a in REAL_ACCOUNTS_DEF}
    old_mocks = db.query(ZaloCustomer).filter(~ZaloCustomer.zalo_id.in_(valid_ids)).all()
    for m in old_mocks:
        for c in db.query(ZaloConversation).filter(ZaloConversation.customer_id == m.id).all():
            db.query(ZaloMessage).filter(ZaloMessage.conversation_id == c.id).delete()
            db.delete(c)
        db.delete(m)
    db.commit()

    results = []
    for acc in REAL_ACCOUNTS_DEF:
        cust = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == acc["zalo_id"]).first()
        if not cust:
            res = process_zalo_inquiry(
                db=db,
                zalo_id=acc["zalo_id"],
                display_name=acc["name"],
                message_text=acc["message"],
                channel=acc["channel"],
                phone=acc["phone"],
            )
            cust = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == acc["zalo_id"]).first()
            if cust:
                cust.avatar_url = acc["avatar_url"]
                db.commit()
            results.append(res)
        else:
            cust.avatar_url = acc["avatar_url"]
            cust.phone = acc["phone"]
            cust.display_name = acc["name"]
            db.commit()
            conv = db.query(ZaloConversation).filter(ZaloConversation.customer_id == cust.id).first()
            results.append({
                "zalo_id": cust.zalo_id,
                "display_name": cust.display_name,
                "phone": cust.phone,
                "channel": cust.channel,
                "avatar_url": cust.avatar_url,
                "conversation_id": conv.id if conv else None,
            })
    return results

from datetime import datetime, timedelta, timezone
from app.models.user import User, UserRole
from app.models.analysis import Analysis, AnalysisPost, AnalysisStatus
from app.services.auth_service import hash_password

def seed_initial_data(db):
    """Khởi tạo tài khoản quản trị và dữ liệu mẫu BĐS thực tế"""
    
    # 1. Đảm bảo tài khoản Admin
    admin_users = [
        {
            "email": "phucloc@realestate.ai",
            "full_name": "Lê Hoàng Phúc Lộc",
            "company_name": "Tập Đoàn BĐS Phúc Lộc",
            "password": hash_password("123456"),
            "role": UserRole.ADMIN,
        },
        {
            "email": "admin@realestate.ai",
            "full_name": "Quản Trị Viên Hệ Thống",
            "company_name": "PropAnalytics Enterprise",
            "password": hash_password("123456"),
            "role": UserRole.ADMIN,
        }
    ]

    primary_user = None
    for item in admin_users:
        u = db.query(User).filter(User.email == item["email"]).first()
        if not u:
            u = User(
                email=item["email"],
                full_name=item["full_name"],
                company_name=item["company_name"],
                hashed_password=item["password"],
                role=item["role"],
                is_active=True,
            )
            db.add(u)
            db.commit()
            db.refresh(u)
        else:
            # Luôn đảm bảo mật khẩu là 123456
            u.hashed_password = item["password"]
            db.commit()
        if item["email"] == "phucloc@realestate.ai":
            primary_user = u

    # 2. Kiểm tra nếu đã có phân tích thì không cần seed lại
    existing_count = db.query(Analysis).count()
    if existing_count > 0:
        return

    user_id = primary_user.id if primary_user else 1

    # Tạo ngày tháng gần đây
    now = datetime.now(timezone.utc)
    dates = [(now - timedelta(days=i)).strftime("%Y-%m-%d") for i in range(14, -1, -1)]

    # DỰ ÁN 1: Vinhomes Grand Park (Tích cực cao)
    vinhomes = Analysis(
        user_id=user_id,
        keyword="Vinhomes Grand Park",
        platforms=["facebook", "twitter", "forum"],
        status=AnalysisStatus.COMPLETED,
        total_posts=85,
        positive_count=58,
        negative_count=12,
        neutral_count=15,
        positive_pct=68.2,
        negative_pct=14.1,
        neutral_pct=17.7,
        avg_sentiment_score=0.48,
        top_keywords=[
            {"text": "tiện ích", "value": 48},
            {"text": "công viên 36ha", "value": 42},
            {"text": "vinbus", "value": 35},
            {"text": "vincom mega mall", "value": 31},
            {"text": "vị trí", "value": 28},
            {"text": "không gian xanh", "value": 25},
            {"text": "hạ tầng", "value": 22},
            {"text": "phí quản lý", "value": 18},
            {"text": "kẹt xe", "value": 14},
            {"text": "giá bán", "value": 30},
            {"text": "cho thuê", "value": 26},
            {"text": "đầu tư", "value": 24},
        ],
        trend_data=[
            {"date": d, "positive": 4 + (i % 3), "negative": 1 if i % 4 == 0 else 0, "neutral": 1, "total": 6 + (i % 3)}
            for i, d in enumerate(dates)
        ],
        platform_distribution={"facebook": 45, "forum": 25, "twitter": 15},
        ai_summary="""BÁO CÁO PHÂN TÍCH: VINHOMES GRAND PARK

Tổng quan: Đã thu thập và phân tích 85 bài đăng và bình luận từ Facebook, Diễn đàn BĐS và X.
Sắc thái dư luận: Rất tích cực (68.2% phản hồi tích cực, chỉ số sentiment 0.48/1.0).
Điểm mạnh được khen ngợi nhiều nhất: Đại công viên 36ha, hệ thống VinBus di chuyển thuận tiện, trường học Vinschool và TTTM Vincom Mega Mall mới khai trương.
Điểm trừ cần cải thiện: Khoảng cách di chuyển vào trung tâm quận 1 còn xa trong giờ cao điểm, phí dịch vụ một số phân khu được đánh giá là chưa đồng đều.""",
        ai_recommendations=[
            "Tiếp tục truyền thông mạnh về tuyến đường Vành Đai 3 kết nối trực tiếp dự án để giải tỏa tâm lý lo ngại về cự ly di chuyển.",
            "Phát huy các hình ảnh thực tế về tiện ích sống xanh và lễ hội cuối tuần nhằm thu hút gia đình trẻ.",
            "Tăng cường đội ngũ chăm sóc khách hàng tại các hội nhóm cư dân Facebook để giải thích minh bạch biểu phí quản lý.",
            "Đẩy mạnh các gói ưu đãi tài chính và hỗ trợ lãi suất cho phân khu căn hộ sắp bàn giao."
        ],
        crisis_detected=0,
        created_at=now - timedelta(days=2),
        completed_at=now - timedelta(days=2),
    )
    db.add(vinhomes)
    db.commit()
    db.refresh(vinhomes)

    # Thêm vài bài post mẫu cho Vinhomes
    posts_sample_vinhomes = [
        {"p": "facebook", "a": "Hoàng Minh Trí", "c": "Công viên 36ha Vinhomes Grand Park cuối tuần đông vui dã man, không khí trong lành rất thích hợp cho gia đình có con nhỏ.", "s": "positive", "score": 0.85, "l": 240, "cm": 45},
        {"p": "facebook", "a": "Thanh Vân BĐS", "c": "Căn 2PN The Origami bàn giao full nội thất, view nội khu vườn Nhật siêu đẹp. Anh chị quan tâm inbox xem nhà ngay nhé!", "s": "positive", "score": 0.72, "l": 88, "cm": 12},
        {"p": "forum", "a": "NguyenKhang_Otofun", "c": "Đi xe VinBus từ Grand Park về Q1 êm ru mà đỡ mệt mỏi cảnh chen chúc kẹt xe. Điểm cộng lớn cho hạ tầng giao thông xanh.", "s": "positive", "score": 0.65, "l": 56, "cm": 19},
        {"p": "forum", "a": "MinhAnh_BDS", "c": "Đường Nguyễn Xiển đoạn vào dự án mấy hôm mưa to vẫn hơi ngập nhẹ và bụi, mong chủ đầu tư sớm mở rộng đường.", "s": "negative", "score": -0.45, "l": 32, "cm": 8},
        {"p": "twitter", "a": "InvestVN", "c": "Vinhomes Grand Park ghi nhận lượng giao dịch thứ cấp tăng 25% trong quý này. Nhu cầu thuê căn hộ đang phục hồi mạnh.", "s": "positive", "score": 0.58, "l": 115, "cm": 14},
        {"p": "facebook", "a": "Ngọc Diệp", "c": "Ban quản lý cần kiểm soát chặt chẽ hơn việc gửi xe ở hầm block S5, giờ cao điểm tìm chỗ đỗ khá bất tiện.", "s": "negative", "score": -0.38, "l": 41, "cm": 22},
    ]
    for ps in posts_sample_vinhomes:
        db.add(AnalysisPost(
            analysis_id=vinhomes.id,
            platform=ps["p"],
            author=ps["a"],
            content=ps["c"],
            sentiment=ps["s"],
            sentiment_score=ps["score"],
            likes=ps["l"],
            comments=ps["cm"],
            shares=ps["l"] // 10,
            posted_at=now - timedelta(days=1),
        ))

    # DỰ ÁN 2: Đất nền Nhơn Trạch (CẢNH BÁO KHỦNG HOẢNG)
    nhontrach = Analysis(
        user_id=user_id,
        keyword="Đất nền Nhơn Trạch",
        platforms=["facebook", "forum"],
        status=AnalysisStatus.COMPLETED,
        total_posts=92,
        positive_count=18,
        negative_count=52,
        neutral_count=22,
        positive_pct=19.6,
        negative_pct=56.5,
        neutral_pct=23.9,
        avg_sentiment_score=-0.42,
        top_keywords=[
            {"text": "chậm bàn giao", "value": 54},
            {"text": "sổ đỏ", "value": 48},
            {"text": "cầu cát lái", "value": 45},
            {"text": "pháp lý", "value": 39},
            {"text": "cắt lỗ", "value": 36},
            {"text": "hạ tầng", "value": 30},
            {"text": "quy hoạch", "value": 28},
            {"text": "đọng vốn", "value": 24},
            {"text": "khiếu nại", "value": 21},
        ],
        trend_data=[
            {"date": d, "positive": 1, "negative": 3 + (i % 4), "neutral": 1 + (i % 2), "total": 5 + (i % 4)}
            for i, d in enumerate(dates)
        ],
        platform_distribution={"facebook": 58, "forum": 34},
        ai_summary="""BÁO CÁO PHÂN TÍCH: ĐẤT NỀN NHƠN TRẠCH

CẢNH BÁO KHỦNG HOẢNG TRUYỀN THÔNG: Tỷ lệ phản hồi tiêu cực đạt mức 56.5% (vượt xa ngưỡng an toàn 40%).
Vấn đề nổi cộm: Nhà đầu tư bức xúc về việc chậm trễ cấp giấy chứng nhận quyền sử dụng đất (sổ đỏ) tại nhiều phân lô, hạ tầng một số khu vực chưa hoàn thiện như cam kết và thông tin về tiến độ thi công Cầu Cát Lái liên tục bị hoãn.
Tâm lý thị trường: Làn sóng đăng bài "cắt lỗ 20-30%", khiếu nại chủ đầu tư xuất hiện dày đặc trên các nhóm BĐS Đồng Nai.""",
        ai_recommendations=[
            "Khẩn cấp: Tổ chức họp đối thoại trực tiếp với các nhà đầu tư để cập nhật tiến trình cấp sổ và giải đáp khúc mắc.",
            "Chủ động truyền thông thông tin pháp lý minh bạch, tránh để các tin đồn tiêu cực lan truyền trên các diễn đàn BĐS.",
            "Cử đội ngũ kỹ thuật hoàn thiện các hạng mục đường giao thông, vỉa hè và điện nước tại các khu vực đã cam kết.",
            "Kiểm soát phát ngôn của đội ngũ môi giới, ngăn chặn việc đưa thông tin sai lệch về thời gian khởi công cầu Cát Lái."
        ],
        crisis_detected=1,
        created_at=now - timedelta(days=1),
        completed_at=now - timedelta(days=1),
    )
    db.add(nhontrach)
    db.commit()
    db.refresh(nhontrach)

    # Thêm posts mẫu cho Nhơn Trạch
    posts_sample_nhontrach = [
        {"p": "facebook", "a": "Lê Tuấn Dũng", "c": "Mua đất dự án ở xã Long Thọ từ 2021 đến nay vẫn chưa thấy sổ đâu, chủ đầu tư hứa hẹn hết lần này đến lần khác!", "s": "negative", "score": -0.82, "l": 180, "cm": 74},
        {"p": "forum", "a": "BDS_DongNai_Expert", "c": "Nhơn Trạch tiềm năng dài hạn nhưng ngắn hạn nhà đầu tư lướt sóng dùng đòn bẩy ngân hàng đang phải gồng lỗ rất nặng.", "s": "negative", "score": -0.55, "l": 92, "cm": 33},
        {"p": "facebook", "a": "Phạm Thị Loan", "c": "Cần bán gấp lô đất thổ cư 100m2 gần khu công nghiệp Nhơn Trạch, hạ giá 200 triệu để thu hồi vốn trả nợ ngân hàng.", "s": "neutral", "score": 0.02, "l": 34, "cm": 15},
        {"p": "forum", "a": "KienThanh_Vn", "c": "Cầu Phước Khánh nối Nhơn Trạch - Nhà Bè đang đẩy nhanh tiến độ, hy vọng sớm thông xe tạo cú hích giao thông.", "s": "positive", "score": 0.61, "l": 64, "cm": 18},
    ]
    for ps in posts_sample_nhontrach:
        db.add(AnalysisPost(
            analysis_id=nhontrach.id,
            platform=ps["p"],
            author=ps["a"],
            content=ps["c"],
            sentiment=ps["s"],
            sentiment_score=ps["score"],
            likes=ps["l"],
            comments=ps["cm"],
            shares=ps["l"] // 10,
            posted_at=now - timedelta(hours=18),
        ))

    # DỰ ÁN 3: Masteri Centre Point (Phân khúc cao cấp)
    masteri = Analysis(
        user_id=user_id,
        keyword="Masteri Centre Point",
        platforms=["facebook", "twitter", "forum"],
        status=AnalysisStatus.COMPLETED,
        total_posts=65,
        positive_count=48,
        negative_count=7,
        neutral_count=10,
        positive_pct=73.8,
        negative_pct=10.8,
        neutral_pct=15.4,
        avg_sentiment_score=0.54,
        top_keywords=[
            {"text": "nội thất cao cấp", "value": 38},
            {"text": "bàn giao đẹp", "value": 34},
            {"text": "tiêu chuẩn 5 sao", "value": 29},
            {"text": "masterise homes", "value": 27},
            {"text": "sảnh sang trọng", "value": 24},
            {"text": "hồ bơi phi thuyền", "value": 22},
            {"text": "giá cao", "value": 16},
        ],
        trend_data=[
            {"date": d, "positive": 3 + (i % 3), "negative": 0 if i % 3 != 0 else 1, "neutral": 1, "total": 4 + (i % 3)}
            for i, d in enumerate(dates)
        ],
        platform_distribution={"facebook": 38, "forum": 18, "twitter": 9},
        ai_summary="""BÁO CÁO PHÂN TÍCH: MASTERI CENTRE POINT

Sắc thái dư luận: Rất tích cực (73.8% phản hồi tích cực, chỉ số sentiment 0.54/1.0).
Đánh giá từ cư dân: Chất lượng hoàn thiện nội thất (Hafele, Kohler) và tiện ích nội khu Compound khép kín nhận được phản hồi vượt kỳ vọng.
Rào cản chính: Mức giá bán thuộc phân khúc cao cấp (từ 65 - 75 triệu/m2) nên thanh khoản giao dịch thứ cấp đòi hỏi khách hàng có tài chính vững chắc.""",
        ai_recommendations=[
            "Tận dụng phản hồi tích cực của các cư dân nhận nhà thực tế để sản xuất video review chân thực trên TikTok và YouTube.",
            "Nhấn mạnh tiêu chuẩn quản lý quốc tế vượt trội so với các phân khu lân cận.",
            "Tổ chức các sự kiện trải nghiệm thực tế không gian sống tại sảnh Lounge và hồ bơi tầng tiện ích."
        ],
        crisis_detected=0,
        created_at=now - timedelta(days=3),
        completed_at=now - timedelta(days=3),
    )
    db.add(masteri)

    db.commit()

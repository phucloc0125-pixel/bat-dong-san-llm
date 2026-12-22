import asyncio
import random
from datetime import datetime, timedelta, timezone
from typing import List, Dict, Any, Callable

TEMPLATES = {
    "facebook": [
        "Dự án {kw} thực sự ấn tượng! Vị trí đắc địa, tiện ích hoàn hảo. Rất đáng đầu tư dài hạn.",
        "Mua căn hộ {kw} được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.",
        "Ai đang tìm hiểu {kw} không? Mình vừa xem trực tiếp, view đẹp nhưng giá hơi cao.",
        "{kw} có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.",
        "Vừa ký hợp đồng mua đất {kw}! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.",
        "Chính sách thanh toán linh hoạt của {kw} rất tốt. Lãi suất hỗ trợ hợp lý.",
        "{kw} bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.",
        "Môi giới {kw} gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.",
        "Sắp ra mắt phân khu mới {kw} với nhiều ưu đãi. Ai quan tâm inbox mình nhé.",
        "{kw} đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.",
        "Cư dân {kw} bức xúc về việc ban quản lý tăng phí giữ xe đột ngột không báo trước.",
        "{kw} nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.",
    ],
    "twitter": [
        "{kw} #BatDongSan giá tăng mạnh Q4 này, nên xuống tiền sớm!",
        "Cư dân {kw} tập trung phản đối ban quản lý tính phí vô lý #BDS #KhieuNai",
        "{kw} được vinh danh Top 10 dự án xanh 2024 #SustainableLiving",
        "Cảnh báo: {kw} có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!",
        "{kw} sắp ra mắt app quản lý cư dân thông minh. #SmartHome #PropTech",
        "Tiến độ {kw} bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!",
        "Review {kw} sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.",
        "{kw} mở bán block mới với ưu đãi lãi suất 0% 18 tháng. Cơ hội đầu tư!",
    ],
    "forum": [
        "[Review thực tế] Sống tại {kw} 6 tháng - Ưu nhược điểm chi tiết từ A-Z",
        "Hỏi anh chị về pháp lý {kw} - sổ đỏ đã về chưa?",
        "[Cảnh báo] {kw} tăng phí gửi xe đột ngột không báo trước!",
        "Tư vấn: Có nên đầu tư shophouse {kw} với mức giá hiện tại?",
        "{kw} - Tiến độ xây dựng Block C cập nhật tháng này",
        "Ai biết thông tin chủ đầu tư {kw}? Muốn check uy tín trước khi xuống tiền.",
        "[Thông báo] Ngày bàn giao {kw} bị lùi thêm 6 tháng - cư dân phẫn nộ!",
        "Đánh giá công ty quản lý vận hành {kw} - Dịch vụ ngày càng đi xuống.",
        "Kinh nghiệm vay ngân hàng mua căn hộ {kw} - Chia sẻ thực tế.",
        "{kw} có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.",
    ],
}

AUTHORS = [
    "Nguyễn Văn An", "Trần Thị Bích", "Lê Hoàng Cường", "Phạm Minh Đức",
    "Hoàng Thu Hà", "Đặng Quốc Hùng", "Bùi Thị Lan", "Vũ Minh Long",
    "Đỗ Thị Mai", "Ngô Xuân Nam", "Trịnh Minh Phúc", "Lý Thị Quỳnh",
    "Cao Văn Sơn", "Đinh Thị Tâm", "Phan Minh Tuấn", "Kiều Thị Uyên",
]


def _rand_date(days_back: int = 30) -> datetime:
    delta = random.randint(0, days_back * 24 * 60)
    return datetime.now(timezone.utc) - timedelta(minutes=delta)


async def crawl_platform(
    keyword: str,
    platform: str,
    post_count: int = 20,
    progress_callback: Callable = None,
) -> List[Dict[str, Any]]:
    posts = []
    templates = TEMPLATES.get(platform.lower(), TEMPLATES["facebook"])
    for i in range(post_count):
        await asyncio.sleep(random.uniform(0.03, 0.08))
        content = random.choice(templates).format(kw=keyword)
        posts.append({
            "platform": platform,
            "content": content,
            "author": random.choice(AUTHORS),
            "url": f"https://{platform}.com/post/{random.randint(100000, 999999)}",
            "likes": random.randint(0, 800),
            "comments": random.randint(0, 150),
            "shares": random.randint(0, 80),
            "posted_at": _rand_date(30),
        })
        if progress_callback:
            await progress_callback(i + 1, post_count, platform)
    return posts


async def run_full_crawl(
    keyword: str,
    platforms: List[str],
    progress_callback: Callable = None,
) -> List[Dict[str, Any]]:
    all_posts = []
    posts_per_platform = max(12, 60 // len(platforms))
    for idx, platform in enumerate(platforms):
        platform_posts = await crawl_platform(
            keyword, platform, posts_per_platform,
            progress_callback=lambda c, t, p=platform, i=idx: progress_callback(
                int(((i * posts_per_platform + c) / (len(platforms) * posts_per_platform)) * 100),
                p, c, t,
            ) if progress_callback else None,
        )
        all_posts.extend(platform_posts)
    return all_posts

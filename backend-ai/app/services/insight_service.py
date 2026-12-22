from typing import List, Dict, Any

CRISIS_THRESHOLD = 40.0


def generate_ai_summary(keyword: str, stats: Dict[str, Any], posts: List[Dict]) -> str:
    total = stats["total_posts"]
    pos_pct = stats["positive_pct"]
    neg_pct = stats["negative_pct"]
    neu_pct = stats["neutral_pct"]
    avg_score = stats["avg_sentiment_score"]
    platforms = stats.get("platform_distribution", {})
    platform_str = ", ".join(f"{k.title()} ({v} bài)" for k, v in platforms.items())

    if pos_pct > 60:
        tone, tone_detail = "rất tích cực", "Dự án đang nhận được sự đón nhận nồng nhiệt từ cộng đồng mạng xã hội."
    elif pos_pct > neg_pct:
        tone, tone_detail = "tương đối tích cực", "Dự án nhìn chung được đánh giá tốt, nhưng vẫn còn ý kiến tiêu cực cần chú ý."
    elif neg_pct > 60:
        tone, tone_detail = "tiêu cực nghiêm trọng", "Dự án đang đối mặt với làn sóng phản đối mạnh. Cần xử lý khủng hoảng truyền thông ngay!"
    elif neg_pct > pos_pct:
        tone, tone_detail = "thiên về tiêu cực", "Dự án có nhiều phản hồi tiêu cực hơn tích cực, cần điều chỉnh chiến lược truyền thông."
    else:
        tone, tone_detail = "trung tính", "Cộng đồng chưa có phản ứng rõ ràng. Đây là thời điểm tốt để chủ động tạo nội dung tích cực."

    neg_posts = [p for p in posts if p["sentiment"] == "negative"]
    neg_topics = []
    topic_map = {
        "tiến độ & bàn giao": ["chậm", "trễ", "lùi", "tiến độ", "bàn giao"],
        "chất lượng xây dựng": ["thấm dột", "chất lượng kém", "hỏng"],
        "phí dịch vụ": ["tăng phí", "phí", "vô lý"],
        "pháp lý": ["pháp lý", "sổ đỏ", "sổ hồng"],
        "hạ tầng": ["ngập", "đường", "hạ tầng"],
    }
    for topic, kws in topic_map.items():
        count = sum(1 for p in neg_posts if any(kw in p["content"].lower() for kw in kws))
        if count > 0:
            neg_topics.append((topic, count))
    neg_topics.sort(key=lambda x: x[1], reverse=True)

    summary = (
        f"📊 **BÁO CÁO PHÂN TÍCH DỰ ÁN: {keyword.upper()}**\n\n"
        f"🔍 **Tổng quan**: AI đã phân tích **{total} bài đăng** từ: {platform_str}.\n\n"
        f"📈 **Xu hướng cảm xúc**: Dư luận về '{keyword}' đang ở mức **{tone}** "
        f"(chỉ số trung bình: {avg_score:.2f} / thang -1 đến +1).\n"
        f"- ✅ Tích cực: {pos_pct}% ({stats['positive_count']} bài)\n"
        f"- ❌ Tiêu cực: {neg_pct}% ({stats['negative_count']} bài)\n"
        f"- ⚪ Trung lập: {neu_pct}% ({stats['neutral_count']} bài)\n\n"
        f"💬 **Đánh giá**: {tone_detail}"
    )
    if neg_topics:
        topics_str = ", ".join(f"**{t[0]}** ({t[1]} phản ánh)" for t in neg_topics[:3])
        summary += f"\n\n⚠️ **Vấn đề nổi cộm**: {topics_str}."
    if neg_pct >= CRISIS_THRESHOLD:
        summary += f"\n\n🚨 **CẢNH BÁO KHỦNG HOẢNG**: Tỷ lệ tiêu cực vượt {CRISIS_THRESHOLD}%! Cần kích hoạt kế hoạch xử lý khủng hoảng truyền thông ngay lập tức!"
    return summary


def generate_recommendations(keyword: str, stats: Dict[str, Any], posts: List[Dict]) -> List[str]:
    neg_pct = stats["negative_pct"]
    pos_pct = stats["positive_pct"]
    neg_posts = [p for p in posts if p["sentiment"] == "negative"]
    recs = []

    has_tiendo = any("chậm" in p["content"].lower() or "lùi" in p["content"].lower() or "tiến độ" in p["content"].lower() for p in neg_posts)
    has_chatluong = any("thấm dột" in p["content"].lower() or "chất lượng kém" in p["content"].lower() for p in neg_posts)
    has_phi = any("tăng phí" in p["content"].lower() or "phí dịch vụ" in p["content"].lower() for p in neg_posts)

    if neg_pct >= CRISIS_THRESHOLD:
        recs.append(f"🚨 Khẩn cấp: Kích hoạt đội ngũ PR xử lý khủng hoảng. Tỷ lệ tiêu cực đạt {neg_pct}%.")
    if has_tiendo:
        recs.append("📅 Tổ chức livestream cập nhật tiến độ xây dựng minh bạch cho cư dân và khách hàng.")
    if has_chatluong:
        recs.append("🔧 Cử đội kỹ thuật kiểm tra và khắc phục ngay sự cố, công bố cam kết chất lượng chính thức.")
    if has_phi:
        recs.append("💰 Tổ chức họp cư dân để giải thích cơ cấu phí và lắng nghe phản hồi.")
    if pos_pct > 60:
        recs.append(f"✨ Sentiment tích cực cao ({pos_pct}%). Đẩy mạnh marketing, tận dụng testimonials từ cư dân hài lòng.")
    if stats["platform_distribution"].get("facebook", 0) > stats["total_posts"] * 0.4:
        recs.append("📱 Facebook là kênh chủ đạo. Tăng cường tương tác trong Facebook Groups BDS địa phương.")
    recs.append(f"📊 Thiết lập theo dõi sentiment tự động hàng tuần cho từ khóa '{keyword}'.")
    return recs[:6]


def detect_crisis(stats: Dict[str, Any]) -> bool:
    return stats["negative_pct"] >= CRISIS_THRESHOLD

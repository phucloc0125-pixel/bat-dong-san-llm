from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from typing import List, Dict, Any, Tuple
from collections import Counter
import re

vader = SentimentIntensityAnalyzer()

NEG_KW = [
    "thất vọng", "phàn nàn", "tệ", "kém", "chậm", "trễ", "lừa đảo",
    "cảnh báo", "ngập", "thấm dột", "khiếu nại", "phẫn nộ", "tức", "bức xúc",
    "vô lý", "tăng phí", "không bàn giao", "lùi tiến độ", "chất lượng kém",
    "làm phiền", "nguy cơ", "phản đối",
]
POS_KW = [
    "ấn tượng", "đẹp", "tốt", "uy tín", "đáng đầu tư", "hoàn hảo",
    "tiện nghi", "hài lòng", "xuất sắc", "tuyệt vời", "chuyên nghiệp",
    "pháp lý rõ", "vinh danh", "top", "xanh", "smart", "lý tưởng",
]
STOPWORDS = {
    "và", "là", "của", "có", "trong", "được", "cho", "với", "này", "đó",
    "các", "một", "về", "tại", "từ", "đến", "khi", "như", "theo", "bị",
    "sẽ", "đang", "đã", "còn", "nên", "thì", "mà", "để", "cũng", "rất",
    "quá", "nhiều", "ít", "hơn", "nhất", "không", "chưa", "ai", "gì",
    "đây", "kia", "họ", "tôi", "mình", "anh", "chị", "em", "bạn", "nào",
}


def _preprocess(text: str) -> str:
    text = re.sub(r"http\S+|www\S+", "", text)
    text = re.sub(r"[#@\[\]]", " ", text)
    return text.strip().lower()


def analyze_sentiment_single(text: str) -> Tuple[str, float]:
    processed = _preprocess(text)
    neg_hits = sum(1 for kw in NEG_KW if kw in processed)
    pos_hits = sum(1 for kw in POS_KW if kw in processed)
    compound = vader.polarity_scores(processed)["compound"]
    domain_score = (pos_hits - neg_hits) * 0.18
    final_score = max(-1.0, min(1.0, compound + domain_score))
    if final_score >= 0.05:
        label = "positive"
    elif final_score <= -0.05:
        label = "negative"
    else:
        label = "neutral"
    return label, round(final_score, 4)


def analyze_posts_batch(posts: List[Dict]) -> List[Dict]:
    result = []
    for p in posts:
        label, score = analyze_sentiment_single(p["content"])
        result.append({**p, "sentiment": label, "sentiment_score": score})
    return result


def extract_keywords(posts: List[Dict], keyword: str, top_n: int = 35) -> List[Dict[str, Any]]:
    all_words = []
    for p in posts:
        words = re.findall(r"\b[\w]{3,}\b", _preprocess(p.get("content", "")))
        for w in words:
            if w not in STOPWORDS and not w.isdigit() and keyword.lower() not in w and len(w) > 2:
                all_words.append(w)
    counter = Counter(all_words)
    top = counter.most_common(top_n)
    return [{"text": w, "value": c} for w, c in top if c >= 1]


def calculate_trend_data(posts: List[Dict]) -> List[Dict[str, Any]]:
    from collections import defaultdict
    daily: Dict = defaultdict(lambda: {"positive": 0, "negative": 0, "neutral": 0, "total": 0})
    for p in posts:
        pa = p.get("posted_at")
        day = pa.strftime("%Y-%m-%d") if hasattr(pa, "strftime") else str(pa)[:10]
        s = p.get("sentiment", "neutral")
        daily[day][s] += 1
        daily[day]["total"] += 1
    return [{"date": d, **v} for d, v in sorted(daily.items())]


def calculate_platform_distribution(posts: List[Dict]) -> Dict[str, int]:
    return dict(Counter(p.get("platform", "unknown") for p in posts))


def compute_analysis_stats(posts: List[Dict]) -> Dict[str, Any]:
    total = len(posts)
    if total == 0:
        return {
            "total_posts": 0, "positive_count": 0, "negative_count": 0, "neutral_count": 0,
            "positive_pct": 0.0, "negative_pct": 0.0, "neutral_pct": 0.0,
            "avg_sentiment_score": 0.0, "top_keywords": [], "trend_data": [], "platform_distribution": {},
        }
    pos = [p for p in posts if p["sentiment"] == "positive"]
    neg = [p for p in posts if p["sentiment"] == "negative"]
    neu = [p for p in posts if p["sentiment"] == "neutral"]
    return {
        "total_posts": total,
        "positive_count": len(pos), "negative_count": len(neg), "neutral_count": len(neu),
        "positive_pct": round(len(pos) / total * 100, 1),
        "negative_pct": round(len(neg) / total * 100, 1),
        "neutral_pct": round(len(neu) / total * 100, 1),
        "avg_sentiment_score": round(sum(p["sentiment_score"] for p in posts) / total, 4),
        "top_keywords": extract_keywords(posts, ""),
        "trend_data": calculate_trend_data(posts),
        "platform_distribution": calculate_platform_distribution(posts),
    }

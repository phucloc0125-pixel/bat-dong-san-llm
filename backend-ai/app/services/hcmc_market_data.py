from __future__ import annotations

import copy
import io
import json
import os
from datetime import datetime
from typing import Dict, Any, List, Optional
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

OVERRIDES_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "hcmc_market_overrides.json")


DATA_SOURCES: List[Dict[str, str]] = [
    {
        "id": "nq87",
        "name": "Nghị quyết số 87/2025/NQ-HĐND của HĐND TP.HCM (hiệu lực từ 01/01/2026)",
        "type": "Văn bản pháp lý Nhà nước",
        "scope": "Bảng giá đất lần đầu theo Luật Đất đai 2024 cho đất ở & đất nông nghiệp phân theo Khu vực I, II, III và Vị trí 1, 2, 3.",
        "key_metrics": "Đất ở Quận 1 trần 687,2 triệu/m²; Quận 7 trung vị 86 triệu/m² (32,4 - 202,5 triệu/m²); Đất nông nghiệp Khu vực III (Củ Chi, Bình Chánh, Hóc Môn, Cần Giờ) từ 0,45 - 0,84 triệu/m² (tăng 50% - 80% so với bảng giá cũ QĐ 79/2024).",
        "url": "https://hochiminhcity.gov.vn"
    },
    {
        "id": "batdongsan",
        "name": "Báo cáo Thị trường BĐS TP.HCM 2025–2026 — Batdongsan.com.vn",
        "type": "Dữ liệu rao bán & mức độ quan tâm thực tế",
        "scope": "Khảo sát giá rao bán đất thổ cư, đất nền thứ cấp và lượng tìm kiếm theo từng quận/huyện TP.HCM.",
        "key_metrics": "Chung cư chiếm ~37% mức độ quan tâm; đất nền Củ Chi giảm trung bình ~23,4% so với đỉnh sốt; Bình Chánh, Hóc Môn giảm cục bộ 5% - 10% ở nhóm ngộp tài chính; Thủ Đức & Quận 7 giữ mặt bằng giá cao.",
        "url": "https://batdongsan.com.vn"
    },
    {
        "id": "cbre_dkra_savills",
        "name": "Báo cáo Nghiên cứu Thị trường CBRE Vietnam, Savills Vietnam & DKRA Group (2025–2026)",
        "type": "Báo cáo phân tích chuyên sâu định kỳ",
        "scope": "Theo dõi giá bán sơ cấp (chủ đầu tư) và thứ cấp (chuyển nhượng) phân khúc căn hộ chung cư TP.HCM.",
        "key_metrics": "Giá sơ cấp bình quân toàn TP.HCM đạt 69,8 - 75 triệu/m² (tăng ~8% năm 2025, đi ngang/neo cao năm 2026); giá thứ cấp bình quân ~60 triệu/m² (điều chỉnh giảm 2% - 5% do áp lực lãi suất ~10-13%/năm).",
        "url": "https://cbrevietnam.com"
    },
    {
        "id": "baochi",
        "name": "Tổng hợp số liệu báo chí kinh tế chính thống (Tuổi Trẻ, Dân Trí, Lao Động, CafeF, VietnamNet)",
        "type": "Tin tức giao dịch & hạ tầng",
        "scope": "Theo dõi tác động trực tiếp từ tuyến Metro số 1, Vành đai 3, nút giao An Phú, cầu Cần Giờ đến từng khu vực Đông - Nam - Tây - Bắc.",
        "key_metrics": "Khu Đông (Thủ Đức) chiếm ~50% nguồn cung căn hộ mới; Khu Nam chiếm ~35%; Khu Tây chiếm ~14%; Khu Trung tâm khan hiếm nguồn cung mới.",
        "url": "https://dantri.com.vn"
    }
]


# Dữ liệu chi tiết theo từng Quận/Huyện & 5 Khu vực TP.HCM (tách biệt 3 loại hình: Thổ cư, Nông nghiệp, Chung cư)
DISTRICT_MARKET_DATA: List[Dict[str, Any]] = [
    {
        "id": "quan-1",
        "district": "Quận 1",
        "region": "Khu Trung Tâm",
        "region_code": "TRUNG_TAM",
        "highlight_driver": "Lõi tài chính - thương mại; Bảng giá đất NQ 87/2026 chạm trần 687,2 tr/m² (Đồng Khởi, Lê Lợi, Nguyễn Huệ).",
        "tho_cu": {
            "label": "Đất thổ cư / Nhà mặt tiền",
            "market_price_min": 400.0,
            "market_price_max": 1000.0,
            "avg_price": 620.0,
            "state_price_2026": "200 – 687,2 tr/m² (Khu vực I)",
            "change_pct": 2.5,
            "trend": "Tăng nhẹ",
            "analysis": "Quỹ đất gần như bằng 0, giá đất mặt tiền và hẻm xe hơi (150-250 tr/m²) neo đỉnh và tăng nhẹ nhờ nhu cầu giữ tài sản trung tâm."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp",
            "market_price_min": 0.0,
            "market_price_max": 0.0,
            "avg_price": 0.0,
            "state_price_2026": "Không phát sinh quỹ đất nông nghiệp thuần túy",
            "change_pct": 0.0,
            "trend": "Không có nguồn cung",
            "analysis": "Quận lõi đô thị đặc biệt, đã đô thị hóa 100%, không còn giao dịch đất nông nghiệp."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 175.0,
            "secondary_price": 138.0,
            "price_range": "100 – 250+ tr/m²",
            "primary_change_pct": 3.2,
            "secondary_change_pct": -1.2,
            "change_pct": 2.1,
            "trend": "Tăng (Sơ cấp)",
            "analysis": "Gần như không có nguồn cung mở bán mới (Savills/CBRE); căn hộ hạng sang giữ giá cao, chuyển nhượng thứ cấp thương lượng nhẹ 1-2%."
        }
    },
    {
        "id": "binh-thanh",
        "district": "Q. Bình Thạnh",
        "region": "Khu Trung Tâm",
        "region_code": "TRUNG_TAM",
        "highlight_driver": "Cận trung tâm giáp Q.1 & Thủ Đức; hiệu suất cho thuê căn hộ cao cấp khu Tân Cảng - Nguyễn Xí tốt.",
        "tho_cu": {
            "label": "Đất thổ cư / Nhà phố",
            "market_price_min": 110.0,
            "market_price_max": 280.0,
            "avg_price": 175.0,
            "state_price_2026": "55 – 145 tr/m² (Khu vực I/II)",
            "change_pct": 1.8,
            "trend": "Tăng nhẹ",
            "analysis": "Nhu cầu ở thực và khai thác cho thuê ổn định giúp đất thổ cư hẻm xe hơi giữ giá và tăng nhẹ 1,8%."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Ven sông",
            "market_price_min": 0.0,
            "market_price_max": 0.0,
            "avg_price": 0.0,
            "state_price_2026": "1,2 – 2,2 tr/m² (Đất xen cài)",
            "change_pct": 0.0,
            "trend": "Không giao dịch",
            "analysis": "Đất nông nghiệp không còn giao dịch thương mại trên thị trường."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 118.0,
            "secondary_price": 86.0,
            "price_range": "65 – 140 tr/m²",
            "primary_change_pct": 2.5,
            "secondary_change_pct": -1.8,
            "change_pct": 1.2,
            "trend": "Ổn định / Tăng nhẹ",
            "analysis": "Các dự án cao cấp gần Metro & Tân Cảng giữ giá tốt; căn hộ cũ trong hẻm sâu điều chỉnh nhẹ ~1,8% để tăng thanh khoản."
        }
    },
    {
        "id": "thu-duc-q2",
        "district": "TP. Thủ Đức (Lõi Q.2 cũ)",
        "region": "Khu Đông",
        "region_code": "KHU_DONG",
        "highlight_driver": "Thủ Thiêm, An Phú, Thảo Điền; hưởng lợi trực tiếp từ tuyến Metro số 1 & nút giao An Phú.",
        "tho_cu": {
            "label": "Đất thổ cư / Đất dự án",
            "market_price_min": 100.0,
            "market_price_max": 260.0,
            "avg_price": 162.0,
            "state_price_2026": "50 – 140+ tr/m² (Trần Não, Mai Chí Thọ)",
            "change_pct": 4.5,
            "trend": "Tăng",
            "analysis": "Khu vực hưởng lợi mạnh nhất từ Metro số 1 đi vào vận hành và nút giao An Phú; đất thổ cư pháp lý sạch tăng 4,5%."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp quy hoạch",
            "market_price_min": 5.5,
            "market_price_max": 12.0,
            "avg_price": 8.0,
            "state_price_2026": "0,9 – 1,8 tr/m² (Khu vực II)",
            "change_pct": -3.0,
            "trend": "Giảm nhẹ",
            "analysis": "Giao dịch đất nông nghiệp chậm lại do quy định siết chuyển mục đích sử dụng và tách thửa."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 115.0,
            "secondary_price": 84.0,
            "price_range": "75 – 165 tr/m²",
            "primary_change_pct": 5.2,
            "secondary_change_pct": -2.5,
            "change_pct": 3.4,
            "trend": "Tăng (Sơ cấp)",
            "analysis": "Chiếm ~50% nguồn cung mới TP.HCM (CBRE). Giá sơ cấp dọc Xa lộ Hà Nội tăng 5,2%; hàng thứ cấp cần bán gấp chiết khấu nhẹ 2-3%."
        }
    },
    {
        "id": "thu-duc-q9",
        "district": "TP. Thủ Đức (Q.9 & Thủ Đức cũ)",
        "region": "Khu Đông",
        "region_code": "KHU_DONG",
        "highlight_driver": "Trục Vinhomes Grand Park, Masteri Centre Point, Vành đai 3; nguồn cung căn hộ & đất nền lớn.",
        "tho_cu": {
            "label": "Đất thổ cư / Phân lô",
            "market_price_min": 38.0,
            "market_price_max": 85.0,
            "avg_price": 56.0,
            "state_price_2026": "22 – 65 tr/m² (Khu vực II/III)",
            "change_pct": -2.0,
            "trend": "Giảm nhẹ",
            "analysis": "Đất mặt tiền gần chợ/Vành đai 3 giữ giá tốt (55-85 tr/m²), nhưng đất phân lô nhỏ lẻ vùng xa (Long Trường, Long Phước) giảm nhẹ 2% do thanh khoản chậm."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Vườn",
            "market_price_min": 2.8,
            "market_price_max": 6.5,
            "avg_price": 4.2,
            "state_price_2026": "0,84 – 1,5 tr/m² (+65% theo NQ 87)",
            "change_pct": -4.5,
            "trend": "Giảm",
            "analysis": "Giá thị trường giảm ~4,5% vì vắng bóng đầu cơ lướt sóng; trong khi Bảng giá Nhà nước NQ 87/2026 tăng ~65% so với quyết định cũ."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 62.0,
            "secondary_price": 49.0,
            "price_range": "45 – 78 tr/m²",
            "primary_change_pct": 3.5,
            "secondary_change_pct": -3.8,
            "change_pct": 0.8,
            "trend": "Phân hóa",
            "analysis": "Phân khu mới mở bán neo giá cao (+3,5%), nhưng căn hộ thứ cấp hết ân hạn nợ gốc chịu áp lực giảm 3,5-4% (Batdongsan.com.vn)."
        }
    },
    {
        "id": "quan-7",
        "district": "Quận 7",
        "region": "Khu Nam",
        "region_code": "KHU_NAM",
        "highlight_driver": "Phú Mỹ Hưng, Nguyễn Văn Linh, Huỳnh Tấn Phát; cộng đồng ở thực ổn định, bảng giá NQ 87 trung vị 86 tr/m².",
        "tho_cu": {
            "label": "Đất thổ cư / Nhà phố",
            "market_price_min": 90.0,
            "market_price_max": 250.0,
            "avg_price": 148.0,
            "state_price_2026": "32,4 – 202,5 tr/m² (Trung vị 86 tr/m²)",
            "change_pct": 2.1,
            "trend": "Tăng nhẹ",
            "analysis": "Quỹ đất khan hiếm, hạ tầng đồng bộ; đất thổ cư hẻm rộng (50-90 tr/m²) và trục chính tăng nhẹ 2,1% phục vụ nhu cầu ở thực."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp xen cài",
            "market_price_min": 0.0,
            "market_price_max": 0.0,
            "avg_price": 0.0,
            "state_price_2026": "1,0 – 1,9 tr/m² (Khu vực II)",
            "change_pct": 0.0,
            "trend": "Không đáng kể",
            "analysis": "Hầu hết đất đã chuyển mục đích sang đất ở đô thị, hầu như không còn đất nông nghiệp giao dịch."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 92.0,
            "secondary_price": 68.0,
            "price_range": "60 – 110 tr/m²",
            "primary_change_pct": 4.0,
            "secondary_change_pct": -1.5,
            "change_pct": 2.4,
            "trend": "Tăng nhẹ",
            "analysis": "Khu Nam chiếm ~35% nguồn cung mới TP.HCM. Các dự án cận Phú Mỹ Hưng neo giá 90-110 tr/m² (+4%), thanh khoản ở thực tốt."
        }
    },
    {
        "id": "nha-be",
        "district": "Huyện Nhà Bè",
        "region": "Khu Nam",
        "region_code": "KHU_NAM",
        "highlight_driver": "Trục Nguyễn Hữu Thọ, kết nối Khu Nam & KĐT Zeitgeist; hưởng lợi hạ tầng hướng biển.",
        "tho_cu": {
            "label": "Đất thổ cư / Đất nền dự án",
            "market_price_min": 23.0,
            "market_price_max": 95.0,
            "avg_price": 52.0,
            "state_price_2026": "18 – 55 tr/m² (Khu vực III)",
            "change_pct": -1.2,
            "trend": "Đi ngang / Giảm nhẹ",
            "analysis": "Giữ giá tốt hơn vùng ven Tây/Bắc nhờ các đại đô thị lớn, nhưng giao dịch chậm nên giá thứ cấp đi ngang hoặc giảm nhẹ ~1,2%."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Đất vườn",
            "market_price_min": 2.2,
            "market_price_max": 5.5,
            "avg_price": 3.6,
            "state_price_2026": "0,45 – 0,84 tr/m² (NQ 87 Khu vực III)",
            "change_pct": -3.5,
            "trend": "Giảm nhẹ",
            "analysis": "Giao dịch đất nông nghiệp trầm lắng (-3,5%); trong khi Bảng giá Nhà nước NQ 87/2026 điều chỉnh tăng ~60-75%."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 58.0,
            "secondary_price": 44.0,
            "price_range": "40 – 68 tr/m²",
            "primary_change_pct": 1.8,
            "secondary_change_pct": -2.6,
            "change_pct": -0.5,
            "trend": "Đi ngang",
            "analysis": "Mức giá mềm hơn Quận 7, phù hợp gia đình trẻ nhưng thị trường thứ cấp chịu chiết khấu ~2,6%."
        }
    },
    {
        "id": "can-gio",
        "district": "Huyện Cần Giờ",
        "region": "Khu Nam",
        "region_code": "KHU_NAM",
        "highlight_driver": "Kỳ vọng siêu dự án đô thị du lịch lấn biển & Cầu Cần Giờ; giá NQ 87 thấp nhất tại Thiềng Liềng (2,3 tr/m²).",
        "tho_cu": {
            "label": "Đất thổ cư / Trục Rừng Sác",
            "market_price_min": 12.0,
            "market_price_max": 50.0,
            "avg_price": 28.5,
            "state_price_2026": "2,3 – 15 tr/m² (Khu vực III)",
            "change_pct": 6.8,
            "trend": "Tăng",
            "analysis": "Khu vực hiếm hoi có sóng tăng (+6,8%) tập trung quanh trục Rừng Sác & Cần Thạnh nhờ thông tin triển khai siêu đô thị biển và Cầu Cần Giờ."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Nuôi trồng thủy sản",
            "market_price_min": 1.2,
            "market_price_max": 3.5,
            "avg_price": 2.1,
            "state_price_2026": "0,45 – 0,70 tr/m² (NQ 87 +70%)",
            "change_pct": -2.0,
            "trend": "Đi ngang / Giảm nhẹ",
            "analysis": "Phần lớn diện tích là rừng phòng hộ & khu dự trữ sinh quyển; đất nông nghiệp thuần giảm nhẹ thanh khoản (-2%)."
        },
        "chung_cu": {
            "label": "Căn hộ / Condotel thấp tầng",
            "primary_price": 0.0,
            "secondary_price": 0.0,
            "price_range": "Chưa mở bán đại trà",
            "primary_change_pct": 0.0,
            "secondary_change_pct": 0.0,
            "change_pct": 0.0,
            "trend": "Đang phát triển",
            "analysis": "Chưa có nguồn cung căn hộ chung cư thương mại hiện hữu; nguồn cung tập trung vào thấp tầng nghỉ dưỡng dự kiến."
        }
    },
    {
        "id": "binh-tan",
        "district": "Quận Bình Tân",
        "region": "Khu Tây",
        "region_code": "KHU_TAY",
        "highlight_driver": "Cửa ngõ phía Tây (Tên Lửa, Kinh Dương Vương); phục vụ nhu cầu ở thực rất mạnh.",
        "tho_cu": {
            "label": "Đất thổ cư / Khu dân cư",
            "market_price_min": 45.0,
            "market_price_max": 110.0,
            "avg_price": 68.0,
            "state_price_2026": "30 – 95 tr/m² (Khu vực II)",
            "change_pct": 1.5,
            "trend": "Tăng nhẹ",
            "analysis": "Ít bị thổi giá ảo; nhu cầu mua ở thực và kinh doanh nhỏ lẻ giúp giá đất thổ cư duy trì mức tăng nhẹ +1,5%."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp còn lại",
            "market_price_min": 4.0,
            "market_price_max": 9.0,
            "avg_price": 6.2,
            "state_price_2026": "0,8 – 1,4 tr/m² (Khu vực II)",
            "change_pct": -2.5,
            "trend": "Giảm nhẹ",
            "analysis": "Quỹ đất nông nghiệp rất ít, giao dịch chuyển nhượng hạn chế (-2,5%)."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 52.0,
            "secondary_price": 43.0,
            "price_range": "39 – 58 tr/m²",
            "primary_change_pct": 3.8,
            "secondary_change_pct": 1.2,
            "change_pct": 3.1,
            "trend": "Tăng",
            "analysis": "Nguồn cung căn hộ vừa túi tiền (dưới 3 tỷ/căn) khan hiếm nhất TP.HCM nên cả sơ cấp (+3,8%) và thứ cấp (+1,2%) đều giữ đà tăng."
        }
    },
    {
        "id": "binh-chanh",
        "district": "Huyện Bình Chánh",
        "region": "Khu Tây",
        "region_code": "KHU_TAY",
        "highlight_driver": "Quốc lộ 50, Trần Văn Giàu, Vĩnh Lộc A/B; áp lực xả hàng đất nền đòn bẩy tài chính.",
        "tho_cu": {
            "label": "Đất thổ cư / Đất nền",
            "market_price_min": 20.0,
            "market_price_max": 69.0,
            "avg_price": 34.5,
            "state_price_2026": "15 – 45 tr/m² (Khu vực III)",
            "change_pct": -4.8,
            "trend": "Giảm",
            "analysis": "Đất nền thứ cấp chịu áp lực giảm giá chào bán từ vài trăm triệu đến hàng tỷ đồng/lô (-4,8%) do nhà đầu tư cắt lỗ đòn bẩy (Dân Trí/Batdongsan)."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Đất vườn",
            "market_price_min": 1.8,
            "market_price_max": 5.0,
            "avg_price": 3.1,
            "state_price_2026": "0,45 – 0,84 tr/m² (NQ 87 +55-75%)",
            "change_pct": -5.5,
            "trend": "Giảm",
            "analysis": "Thị trường thực tế trầm lắng (-5,5%) do siết chặt phân lô tách thửa; Bảng giá Nhà nước 2026 tăng mạnh 55-75% để tính thuế chuyển mục đích."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 48.0,
            "secondary_price": 38.0,
            "price_range": "35 – 56 tr/m²",
            "primary_change_pct": 2.2,
            "secondary_change_pct": -2.0,
            "change_pct": 0.5,
            "trend": "Đi ngang",
            "analysis": "Các dự án giá vừa phải phục vụ nhu cầu ở thực giữ được sức mua; phân khúc cao cấp hơn chậm thanh khoản."
        }
    },
    {
        "id": "cu-chi",
        "district": "Huyện Củ Chi",
        "region": "Khu Bắc - Tây Bắc",
        "region_code": "KHU_BAC",
        "highlight_driver": "Khu vực giảm sâu nhất TP.HCM sau chu kỳ sốt đất; chờ hạ tầng Vành đai 3, Cao tốc TP.HCM - Mộc Bài.",
        "tho_cu": {
            "label": "Đất thổ cư / Đất nền vùng ven",
            "market_price_min": 8.0,
            "market_price_max": 35.0,
            "avg_price": 17.5,
            "state_price_2026": "5 – 25 tr/m² (TL8, QL22 - Khu vực III)",
            "change_pct": -23.4,
            "trend": "Giảm mạnh",
            "analysis": "Theo dữ liệu Batdongsan.com.vn & Dân Trí, giá đất nền Củ Chi giảm trung bình hơn 23% so với đỉnh sốt trước đó; dòng tiền đầu cơ rút mạnh."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Đất vườn lớn",
            "market_price_min": 0.9,
            "market_price_max": 2.8,
            "avg_price": 1.6,
            "state_price_2026": "0,45 – 0,84 tr/m² (NQ 87 tăng 50-80%)",
            "change_pct": -12.5,
            "trend": "Giảm mạnh",
            "analysis": "Giao dịch đất nông nghiệp/vườn thực tế giảm sâu -12,5% vì mất khả năng tách thửa phân lô; ngược lại khung giá Nhà nước tăng 50-80%."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư / NƠXH",
            "primary_price": 32.0,
            "secondary_price": 26.0,
            "price_range": "24 – 36 tr/m²",
            "primary_change_pct": 1.0,
            "secondary_change_pct": -3.0,
            "change_pct": -1.5,
            "trend": "Giảm nhẹ",
            "analysis": "Số lượng dự án chung cư thương mại còn ít, chủ yếu nhà ở xã hội và khu công nghiệp."
        }
    },
    {
        "id": "hoc-mon",
        "district": "Huyện Hóc Môn",
        "region": "Khu Bắc - Tây Bắc",
        "region_code": "KHU_BAC",
        "highlight_driver": "Trục Song hành QL22, Phan Văn Hớn, Bà Điểm; nhà đầu tư cắt lỗ lô lớn.",
        "tho_cu": {
            "label": "Đất thổ cư / Hẻm dân cư",
            "market_price_min": 18.0,
            "market_price_max": 58.0,
            "avg_price": 32.0,
            "state_price_2026": "10 – 35 tr/m² (Khu vực III)",
            "change_pct": -6.5,
            "trend": "Giảm",
            "analysis": "Thanh khoản sụt giảm khiến nhiều chủ đất tại Bà Điểm, Xuân Thới Thượng giảm giá chào bán 5-10% (vài trăm triệu/lô) để xoay dòng tiền."
        },
        "nong_nghiep": {
            "label": "Đất nông nghiệp / Trồng cây",
            "market_price_min": 1.3,
            "market_price_max": 3.4,
            "avg_price": 2.2,
            "state_price_2026": "0,45 – 0,84 tr/m² (NQ 87 Khu vực III)",
            "change_pct": -8.2,
            "trend": "Giảm",
            "analysis": "Nhu cầu mua đất nông nghiệp chờ chuyển đổi giảm mạnh (-8,2%) do chi phí chuyển mục đích lên thổ cư theo bảng giá 2026 tăng cao."
        },
        "chung_cu": {
            "label": "Căn hộ chung cư",
            "primary_price": 39.0,
            "secondary_price": 33.0,
            "price_range": "31 – 44 tr/m²",
            "primary_change_pct": 2.4,
            "secondary_change_pct": -1.0,
            "change_pct": 1.2,
            "trend": "Ổn định",
            "analysis": "Phân khúc giá dưới 40 triệu/m² thu hút tốt người mua ở thực khu vực cửa ngõ Tây Bắc."
        }
    }
]


# Chuỗi thời gian theo quý (Q1/2024 -> Q4/2026) chia theo 5 Khu vực & 3 Loại hình cho Biểu đồ Line Chart
QUARTERLY_TRENDS: Dict[str, List[Dict[str, Any]]] = {
    "tho_cu": [
        {"quarter": "Q1/2024", "Khu Trung Tâm": 388, "Khu Đông": 102, "Khu Nam": 73, "Khu Tây": 49, "Khu Bắc (Củ Chi/HM)": 31},
        {"quarter": "Q2/2024", "Khu Trung Tâm": 390, "Khu Đông": 104, "Khu Nam": 74, "Khu Tây": 49.5, "Khu Bắc (Củ Chi/HM)": 30.2},
        {"quarter": "Q3/2024", "Khu Trung Tâm": 391, "Khu Đông": 106, "Khu Nam": 74.8, "Khu Tây": 50, "Khu Bắc (Củ Chi/HM)": 29.0},
        {"quarter": "Q4/2024", "Khu Trung Tâm": 393, "Khu Đông": 108, "Khu Nam": 75.5, "Khu Tây": 50.5, "Khu Bắc (Củ Chi/HM)": 28.1},
        {"quarter": "Q1/2025", "Khu Trung Tâm": 395, "Khu Đông": 110, "Khu Nam": 77, "Khu Tây": 51.2, "Khu Bắc (Củ Chi/HM)": 27.6},
        {"quarter": "Q2/2025", "Khu Trung Tâm": 396, "Khu Đông": 111.5, "Khu Nam": 78, "Khu Tây": 51.5, "Khu Bắc (Củ Chi/HM)": 26.8},
        {"quarter": "Q3/2025", "Khu Trung Tâm": 397.5, "Khu Đông": 110.2, "Khu Nam": 78.5, "Khu Tây": 51.0, "Khu Bắc (Củ Chi/HM)": 25.9},
        {"quarter": "Q4/2025", "Khu Trung Tâm": 399, "Khu Đông": 109.5, "Khu Nam": 79.0, "Khu Tây": 50.8, "Khu Bắc (Củ Chi/HM)": 25.2},
        {"quarter": "Q1/2026", "Khu Trung Tâm": 401, "Khu Đông": 110.5, "Khu Nam": 79.8, "Khu Tây": 50.5, "Khu Bắc (Củ Chi/HM)": 24.5},
        {"quarter": "Q2/2026", "Khu Trung Tâm": 403, "Khu Đông": 111.2, "Khu Nam": 80.2, "Khu Tây": 50.9, "Khu Bắc (Củ Chi/HM)": 24.1},
        {"quarter": "Q3/2026", "Khu Trung Tâm": 404.5, "Khu Đông": 111.8, "Khu Nam": 80.5, "Khu Tây": 51.1, "Khu Bắc (Củ Chi/HM)": 23.8},
        {"quarter": "Q4/2026", "Khu Trung Tâm": 406.0, "Khu Đông": 112.4, "Khu Nam": 81.0, "Khu Tây": 51.3, "Khu Bắc (Củ Chi/HM)": 23.4},
    ],
    "nong_nghiep": [
        {"quarter": "Q1/2024", "Khu Đông (Ven)": 6.9, "Khu Nam (Nhà Bè/CG)": 3.3, "Khu Tây (Bình Chánh)": 3.6, "Khu Bắc (Củ Chi/HM)": 2.4, "Bảng giá NN (QĐ cũ->NQ87)": 0.45},
        {"quarter": "Q3/2024", "Khu Đông (Ven)": 6.6, "Khu Nam (Nhà Bè/CG)": 3.2, "Khu Tây (Bình Chánh)": 3.5, "Khu Bắc (Củ Chi/HM)": 2.25, "Bảng giá NN (QĐ cũ->NQ87)": 0.48},
        {"quarter": "Q1/2025", "Khu Đông (Ven)": 6.4, "Khu Nam (Nhà Bè/CG)": 3.1, "Khu Tây (Bình Chánh)": 3.4, "Khu Bắc (Củ Chi/HM)": 2.15, "Bảng giá NN (QĐ cũ->NQ87)": 0.52},
        {"quarter": "Q3/2025", "Khu Đông (Ven)": 6.3, "Khu Nam (Nhà Bè/CG)": 3.0, "Khu Tây (Bình Chánh)": 3.3, "Khu Bắc (Củ Chi/HM)": 2.05, "Bảng giá NN (QĐ cũ->NQ87)": 0.55},
        {"quarter": "Q1/2026", "Khu Đông (Ven)": 6.2, "Khu Nam (Nhà Bè/CG)": 2.95, "Khu Tây (Bình Chánh)": 3.2, "Khu Bắc (Củ Chi/HM)": 1.98, "Bảng giá NN (QĐ cũ->NQ87)": 0.78},
        {"quarter": "Q4/2026", "Khu Đông (Ven)": 6.1, "Khu Nam (Nhà Bè/CG)": 2.85, "Khu Tây (Bình Chánh)": 3.1, "Khu Bắc (Củ Chi/HM)": 1.90, "Bảng giá NN (QĐ cũ->NQ87)": 0.84},
    ],
    "chung_cu": [
        {"quarter": "Q1/2024", "Khu Trung Tâm": 135, "Khu Đông (Sơ cấp)": 81, "Khu Nam": 69, "Khu Tây": 43, "Thứ cấp toàn TP": 57},
        {"quarter": "Q3/2024", "Khu Trung Tâm": 139, "Khu Đông (Sơ cấp)": 84, "Khu Nam": 72, "Khu Tây": 44.5, "Thứ cấp toàn TP": 59},
        {"quarter": "Q1/2025", "Khu Trung Tâm": 143, "Khu Đông (Sơ cấp)": 88, "Khu Nam": 75, "Khu Tây": 46.5, "Thứ cấp toàn TP": 62},
        {"quarter": "Q3/2025", "Khu Trung Tâm": 145, "Khu Đông (Sơ cấp)": 90.5, "Khu Nam": 77.5, "Khu Tây": 48.0, "Thứ cấp toàn TP": 61.5},
        {"quarter": "Q1/2026", "Khu Trung Tâm": 146, "Khu Đông (Sơ cấp)": 91.5, "Khu Nam": 79.0, "Khu Tây": 49.0, "Thứ cấp toàn TP": 60.2},
        {"quarter": "Q4/2026", "Khu Trung Tâm": 146.5, "Khu Đông (Sơ cấp)": 92.8, "Khu Nam": 80.5, "Khu Tây": 50.0, "Thứ cấp toàn TP": 59.0},
    ]
}


def _compute_trend_label(change_pct: float) -> str:
    if change_pct >= 4.0:
        return "Tăng"
    if change_pct > 0.5:
        return "Tăng nhẹ"
    if change_pct >= -0.5:
        return "Đi ngang"
    if change_pct <= -10.0:
        return "Giảm mạnh"
    return "Giảm"


def _load_overrides() -> Dict[str, Any]:
    if os.path.exists(OVERRIDES_FILE):
        try:
            with open(OVERRIDES_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}


def _save_overrides(data: Dict[str, Any]) -> None:
    with open(OVERRIDES_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def _load_live_districts() -> List[Dict[str, Any]]:
    live = copy.deepcopy(DISTRICT_MARKET_DATA)
    overrides = _load_overrides().get("districts", {})
    for d in live:
        did = d["id"]
        if did in overrides:
            for ptype in ["tho_cu", "nong_nghiep", "chung_cu"]:
                if ptype in overrides[did]:
                    d[ptype].update(overrides[did][ptype])
    return live


def update_district_market_data(
    district_id: str,
    property_type: str,
    updates: Dict[str, Any],
) -> Dict[str, Any]:
    if property_type not in ["tho_cu", "nong_nghiep", "chung_cu"]:
        raise ValueError("Loại hình BĐS không hợp lệ")

    live = _load_live_districts()
    target = next((d for d in live if d["id"] == district_id), None)
    if not target:
        raise ValueError("Không tìm thấy quận/huyện yêu cầu")

    overrides_data = _load_overrides()
    if "districts" not in overrides_data:
        overrides_data["districts"] = {}
    if district_id not in overrides_data["districts"]:
        overrides_data["districts"][district_id] = {}

    seg_override = overrides_data["districts"][district_id].get(property_type, {})

    if property_type in ["tho_cu", "nong_nghiep"]:
        for key in ["market_price_min", "market_price_max", "avg_price", "change_pct"]:
            if key in updates and updates[key] is not None:
                seg_override[key] = round(float(updates[key]), 2)
        if "state_price_2026" in updates and updates["state_price_2026"] is not None:
            seg_override["state_price_2026"] = str(updates["state_price_2026"]).strip()
        if "analysis" in updates and updates["analysis"] is not None:
            seg_override["analysis"] = str(updates["analysis"]).strip()

        new_pct = seg_override.get("change_pct", target[property_type]["change_pct"])
        seg_override["trend"] = _compute_trend_label(float(new_pct))
    else:
        for key in ["primary_price", "secondary_price", "primary_change_pct", "secondary_change_pct"]:
            if key in updates and updates[key] is not None:
                seg_override[key] = round(float(updates[key]), 2)
        if "price_range" in updates and updates["price_range"]:
            seg_override["price_range"] = str(updates["price_range"]).strip()
        if "analysis" in updates and updates["analysis"] is not None:
            seg_override["analysis"] = str(updates["analysis"]).strip()

        p_chg = float(seg_override.get("primary_change_pct", target["chung_cu"]["primary_change_pct"]))
        s_chg = float(seg_override.get("secondary_change_pct", target["chung_cu"]["secondary_change_pct"]))
        overall_chg = updates.get("change_pct")
        if overall_chg is None:
            overall_chg = round(p_chg * 0.6 + s_chg * 0.4, 1)
        seg_override["change_pct"] = round(float(overall_chg), 1)
        seg_override["trend"] = _compute_trend_label(seg_override["change_pct"])

    overrides_data["districts"][district_id][property_type] = seg_override
    overrides_data["updated_at"] = datetime.now().strftime("%Y-%m-%d %H:%M")
    _save_overrides(overrides_data)

    return get_hcmc_market_payload()


def reset_hcmc_market_overrides() -> Dict[str, Any]:
    if os.path.exists(OVERRIDES_FILE):
        os.remove(OVERRIDES_FILE)
    return get_hcmc_market_payload()


def get_hcmc_market_payload(
    region: Optional[str] = None,
    property_type: Optional[str] = None
) -> Dict[str, Any]:
    """Trả về toàn bộ dữ liệu thị trường BĐS TP.HCM có phân chia khu vực, loại đất & nguồn dẫn."""
    all_districts = _load_live_districts()
    overrides_meta = _load_overrides()
    updated_at = overrides_meta.get("updated_at", "2026-12-13")

    districts = all_districts
    if region and region != "ALL":
        districts = [d for d in districts if d["region_code"] == region]

    # Tính động danh sách Top Tăng & Top Giảm dựa trên số liệu thực tế mới nhất
    tho_cu_sorted = sorted(all_districts, key=lambda x: x["tho_cu"]["change_pct"], reverse=True)
    rising_tc = [d for d in tho_cu_sorted if d["tho_cu"]["change_pct"] > 0][:3]
    declining_tc = [d for d in reversed(tho_cu_sorted) if d["tho_cu"]["change_pct"] < 0][:3]

    nn_valid = [d for d in all_districts if d["nong_nghiep"]["avg_price"] > 0]
    nn_sorted = sorted(nn_valid, key=lambda x: x["nong_nghiep"]["change_pct"], reverse=True)
    rising_nn = [d for d in nn_sorted if d["nong_nghiep"]["change_pct"] > 0][:2]
    declining_nn = [d for d in reversed(nn_sorted) if d["nong_nghiep"]["change_pct"] < 0][:2]

    cc_valid = [d for d in all_districts if d["chung_cu"]["primary_price"] > 0]
    cc_sorted_pri = sorted(cc_valid, key=lambda x: x["chung_cu"]["primary_change_pct"], reverse=True)
    cc_sorted_sec = sorted(cc_valid, key=lambda x: x["chung_cu"]["secondary_change_pct"])

    rising_zones = []
    for d in tho_cu_sorted:
        if d["tho_cu"]["change_pct"] > 0:
            rising_zones.append({
                "area": f"{d['district']} ({d['tho_cu']['label']})",
                "region": d["region"],
                "change_pct": d["tho_cu"]["change_pct"],
                "price": f"{d['tho_cu']['avg_price']} tr/m² ({d['tho_cu']['market_price_min']} - {d['tho_cu']['market_price_max']} tr/m²)",
                "reason": d["tho_cu"]["analysis"],
            })
        if len(rising_zones) >= 5:
            break

    declining_zones = []
    for d in reversed(tho_cu_sorted):
        if d["tho_cu"]["change_pct"] < 0:
            declining_zones.append({
                "area": f"{d['district']} ({d['tho_cu']['label']})",
                "region": d["region"],
                "change_pct": d["tho_cu"]["change_pct"],
                "price": f"{d['tho_cu']['avg_price']} tr/m² ({d['tho_cu']['market_price_min']} - {d['tho_cu']['market_price_max']} tr/m²)",
                "reason": d["tho_cu"]["analysis"],
            })
    for d in reversed(nn_sorted):
        if d["nong_nghiep"]["change_pct"] <= -8.0 and len(declining_zones) < 5:
            declining_zones.append({
                "area": f"{d['district']} ({d['nong_nghiep']['label']})",
                "region": d["region"],
                "change_pct": d["nong_nghiep"]["change_pct"],
                "price": f"{d['nong_nghiep']['avg_price']} tr/m² (Thị trường)",
                "reason": d["nong_nghiep"]["analysis"],
            })
    if len(declining_zones) < 5 and cc_sorted_sec:
        worst_cc = cc_sorted_sec[0]
        declining_zones.append({
            "area": f"Chung cư Thứ cấp {worst_cc['district']}",
            "region": worst_cc["region"],
            "change_pct": worst_cc["chung_cu"]["secondary_change_pct"],
            "price": f"{worst_cc['chung_cu']['secondary_price']} tr/m² (Thứ cấp)",
            "reason": worst_cc["chung_cu"]["analysis"],
        })

    # Cập nhật điểm cuối Q4/2026 trên chuỗi thời gian theo số liệu mới nhất nếu có điều chỉnh
    trends = copy.deepcopy(QUARTERLY_TRENDS)
    def avg_reg(code: str, ptype: str, field: str) -> Optional[float]:
        vals = [d[ptype][field] for d in all_districts if d["region_code"] == code and d[ptype].get(field, 0) > 0]
        return round(sum(vals) / len(vals), 1) if vals else None

    if trends["tho_cu"]:
        last_tc = trends["tho_cu"][-1]
        if avg_reg("TRUNG_TAM", "tho_cu", "avg_price"):
            last_tc["Khu Trung Tâm"] = avg_reg("TRUNG_TAM", "tho_cu", "avg_price")
        if avg_reg("KHU_DONG", "tho_cu", "avg_price"):
            last_tc["Khu Đông"] = avg_reg("KHU_DONG", "tho_cu", "avg_price")
        if avg_reg("KHU_NAM", "tho_cu", "avg_price"):
            last_tc["Khu Nam"] = avg_reg("KHU_NAM", "tho_cu", "avg_price")
        if avg_reg("KHU_TAY", "tho_cu", "avg_price"):
            last_tc["Khu Tây"] = avg_reg("KHU_TAY", "tho_cu", "avg_price")
        if avg_reg("KHU_BAC", "tho_cu", "avg_price"):
            last_tc["Khu Bắc (Củ Chi/HM)"] = avg_reg("KHU_BAC", "tho_cu", "avg_price")

    tho_cu_prices = [d["tho_cu"]["avg_price"] for d in all_districts if d["tho_cu"]["avg_price"] > 0]
    nn_prices = [d["nong_nghiep"]["avg_price"] for d in nn_valid]
    cc_pri_prices = [d["chung_cu"]["primary_price"] for d in cc_valid]
    cc_sec_prices = [d["chung_cu"]["secondary_price"] for d in cc_valid]

    return {
        "updated_at": updated_at,
        "has_custom_updates": bool(overrides_meta.get("districts")),
        "city": "TP. Hồ Chí Minh",
        "summary": {
            "tho_cu": {
                "title": "Đất Thổ Cư / Đất Nền",
                "avg_market_range": f"{min(tho_cu_prices):g} – {max(tho_cu_prices):g} tr/m²",
                "state_price_note": "NQ 87/2025/NQ-HĐND (01/01/2026): Trần Q.1 đạt 687,2 tr/m²",
                "overall_trend": "Phân hóa mạnh theo khu vực & hạ tầng kết nối",
                "rising_leader": ", ".join([f"{d['district'].replace('Huyện ', '').replace('Quận ', 'Q.')} ({d['tho_cu']['change_pct']:+g}%)" for d in rising_tc[:2]]) or "Chưa ghi nhận",
                "declining_leader": ", ".join([f"{d['district'].replace('Huyện ', '').replace('Quận ', 'Q.')} ({d['tho_cu']['change_pct']:+g}%)" for d in declining_tc[:2]]) or "Không có khu vực giảm"
            },
            "nong_nghiep": {
                "title": "Đất Nông Nghiệp / Vườn",
                "avg_market_range": f"{min(nn_prices):g} – {max(nn_prices):g} tr/m² (Thị trường)" if nn_prices else "0,9 – 6,5 tr/m²",
                "state_price_note": "NQ 87 Khu vực III: 0,45 – 0,84 tr/m² (Bảng giá NN tăng +50% → +80%)",
                "overall_trend": "Giao dịch thực tế trầm lắng do siết tách thửa",
                "rising_leader": ", ".join([f"{d['district'].replace('Huyện ', '')} ({d['nong_nghiep']['change_pct']:+g}%)" for d in rising_nn[:2]]) or "Bảng giá Nhà nước NQ 87 (+50% → +80%)",
                "declining_leader": ", ".join([f"{d['district'].replace('Huyện ', '')} ({d['nong_nghiep']['change_pct']:+g}%)" for d in declining_nn[:2]]) or "Không có khu vực giảm"
            },
            "chung_cu": {
                "title": "Căn Hộ Chung Cư",
                "avg_market_range": f"Sơ cấp TB: {round(sum(cc_pri_prices)/len(cc_pri_prices), 1)} tr/m² | Thứ cấp TB: {round(sum(cc_sec_prices)/len(cc_sec_prices), 1)} tr/m²",
                "state_price_note": "Nguồn cung mới: 60-80% thuộc phân khúc cao cấp/hạng sang",
                "overall_trend": "Sơ cấp neo cao | Thứ cấp điều chỉnh theo thanh khoản",
                "rising_leader": ", ".join([f"{d['district'].replace('TP. Thủ Đức ', 'TĐ ')} ({d['chung_cu']['primary_change_pct']:+g}% sơ cấp)" for d in cc_sorted_pri[:2]]),
                "declining_leader": ", ".join([f"{d['district'].replace('TP. Thủ Đức ', 'TĐ ')} ({d['chung_cu']['secondary_change_pct']:+g}% thứ cấp)" for d in cc_sorted_sec[:2]])
            }
        },
        "districts": districts,
        "quarterly_trends": trends,
        "rising_zones": rising_zones,
        "declining_zones": declining_zones,
        "sources": DATA_SOURCES,
        "methodology_note": (
            "Số liệu được tổng hợp chéo giữa: (1) Bảng giá đất pháp lý theo Nghị quyết 87/2025/NQ-HĐND TP.HCM (áp dụng 01/01/2026); "
            "(2) Dữ liệu tin rao bán và thanh khoản thực tế từ Batdongsan.com.vn; và (3) Báo cáo nghiên cứu thị trường định kỳ của CBRE, Savills, DKRA Group (2025–2026). "
            "Admin có thể cập nhật số liệu mới nhất theo từng khu vực ngay trên hệ thống để tự động tính lại biểu đồ và file Excel."
        )
    }


def generate_hcmc_market_excel() -> bytes:
    """Xuất toàn bộ dữ liệu phân tích đất TP.HCM theo khu vực & loại hình ra file Excel (.xlsx) chuyên nghiệp."""
    live_districts = _load_live_districts()
    wb = openpyxl.Workbook()

    header_fill = PatternFill(start_color="0D121F", end_color="0D121F", fill_type="solid")
    sub_fill = PatternFill(start_color="1E293B", end_color="1E293B", fill_type="solid")
    gold_font = Font(name="Calibri", size=11, bold=True, color="FBBF24")
    white_bold = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    normal_font = Font(name="Calibri", size=10, color="1E293B")
    green_font = Font(name="Calibri", size=10, bold=True, color="059669")
    red_font = Font(name="Calibri", size=10, bold=True, color="DC2626")

    thin_border = Border(
        left=Side(style="thin", color="CBD5E1"),
        right=Side(style="thin", color="CBD5E1"),
        top=Side(style="thin", color="CBD5E1"),
        bottom=Side(style="thin", color="CBD5E1"),
    )

    def style_header(ws, row_idx, cols):
        for c in range(1, cols + 1):
            cell = ws.cell(row=row_idx, column=c)
            cell.fill = header_fill
            cell.font = gold_font
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            cell.border = thin_border
        ws.row_dimensions[row_idx].height = 28

    # Sheet 1: Tổng hợp Đất Thổ Cư TP.HCM
    ws1 = wb.active
    ws1.title = "1_Dat_Tho_Cu_TPHCM"
    ws1.append(["BẢNG PHÂN TÍCH GIÁ ĐẤT THỔ CƯ / ĐẤT NỀN TP.HCM THEO KHU VỰC (2025 - 2026)"])
    ws1.merge_cells("A1:H1")
    ws1["A1"].font = Font(name="Calibri", size=13, bold=True, color="B45309")
    ws1.append(["Khu Vực", "Quận / Huyện", "Giá TT Thấp Nhất (tr/m²)", "Giá TT Cao Nhất (tr/m²)", "Giá TT Trung Bình (tr/m²)", "Bảng Giá Nhà Nước NQ 87/2026", "Tăng / Giảm (%)", "Phân Tích & Nguyên Nhân"])
    style_header(ws1, 2, 8)

    for d in live_districts:
        tc = d["tho_cu"]
        row_idx = ws1.max_row + 1
        ws1.append([
            d["region"], d["district"], tc["market_price_min"], tc["market_price_max"],
            tc["avg_price"], tc["state_price_2026"], f"{tc['change_pct']:+.1f}%", tc["analysis"]
        ])
        for c in range(1, 9):
            cell = ws1.cell(row=row_idx, column=c)
            cell.font = green_font if (c == 7 and tc["change_pct"] > 0) else (red_font if (c == 7 and tc["change_pct"] < 0) else normal_font)
            cell.border = thin_border
            cell.alignment = Alignment(vertical="center", wrap_text=True)

    # Sheet 2: Đất Nông Nghiệp TP.HCM
    ws2 = wb.create_sheet(title="2_Dat_Nong_Nghiep_TPHCM")
    ws2.append(["BẢNG PHÂN TÍCH GIÁ ĐẤT NÔNG NGHIỆP TP.HCM (THỊ TRƯỜNG VS BẢNG GIÁ NQ 87/2026)"])
    ws2.merge_cells("A1:H1")
    ws2["A1"].font = Font(name="Calibri", size=13, bold=True, color="B45309")
    ws2.append(["Khu Vực", "Quận / Huyện", "Giá TT Thấp Nhất (tr/m²)", "Giá TT Cao Nhất (tr/m²)", "Giá TT Trung Bình (tr/m²)", "Bảng Giá NN NQ 87/2026", "Tăng/Giảm TT (%)", "Phân Tích Thực Tế"])
    style_header(ws2, 2, 8)

    for d in live_districts:
        nn = d["nong_nghiep"]
        row_idx = ws2.max_row + 1
        ws2.append([
            d["region"], d["district"], nn["market_price_min"], nn["market_price_max"],
            nn["avg_price"], nn["state_price_2026"], f"{nn['change_pct']:+.1f}%", nn["analysis"]
        ])
        for c in range(1, 9):
            cell = ws2.cell(row=row_idx, column=c)
            cell.font = green_font if (c == 7 and nn["change_pct"] > 0) else (red_font if (c == 7 and nn["change_pct"] < 0) else normal_font)
            cell.border = thin_border
            cell.alignment = Alignment(vertical="center", wrap_text=True)

    # Sheet 3: Căn Hộ Chung Cư TP.HCM
    ws3 = wb.create_sheet(title="3_Can_Ho_Chung_Cu_TPHCM")
    ws3.append(["BẢNG PHÂN TÍCH GIÁ CĂN HỘ CHUNG CƯ TP.HCM (SƠ CẤP VS THỨ CẤP - CBRE/DKRA)"])
    ws3.merge_cells("A1:H1")
    ws3["A1"].font = Font(name="Calibri", size=13, bold=True, color="B45309")
    ws3.append(["Khu Vực", "Quận / Huyện", "Giá Sơ Cấp TB (tr/m²)", "Giá Thứ Cấp TB (tr/m²)", "Biên Độ Giá (tr/m²)", "Tăng/Giảm Sơ Cấp (%)", "Tăng/Giảm Thứ Cấp (%)", "Phân Tích Nguồn Cung & Thanh Khoản"])
    style_header(ws3, 2, 8)

    for d in live_districts:
        cc = d["chung_cu"]
        row_idx = ws3.max_row + 1
        ws3.append([
            d["region"], d["district"], cc["primary_price"], cc["secondary_price"],
            cc["price_range"], f"{cc['primary_change_pct']:+.1f}%", f"{cc['secondary_change_pct']:+.1f}%", cc["analysis"]
        ])
        for c in range(1, 9):
            cell = ws3.cell(row=row_idx, column=c)
            cell.border = thin_border
            cell.alignment = Alignment(vertical="center", wrap_text=True)
            if c == 6:
                cell.font = green_font if cc["primary_change_pct"] > 0 else (red_font if cc["primary_change_pct"] < 0 else normal_font)
            elif c == 7:
                cell.font = green_font if cc["secondary_change_pct"] > 0 else (red_font if cc["secondary_change_pct"] < 0 else normal_font)
            else:
                cell.font = normal_font

    # Sheet 4: Nguồn dữ liệu & Phương pháp
    ws4 = wb.create_sheet(title="4_Nguon_Du_Lieu_Chinh_Thong")
    ws4.append(["CƠ SỞ DỮ LIỆU & NGUỒN THAM KHẢO CHÍNH THỨC"])
    ws4.merge_cells("A1:D1")
    ws4["A1"].font = Font(name="Calibri", size=13, bold=True, color="B45309")
    ws4.append(["Nguồn Dữ Liệu", "Loại Nguồn", "Phạm Vi Áp Dụng", "Chỉ Số Trọng Tâm"])
    style_header(ws4, 2, 4)

    for src in DATA_SOURCES:
        row_idx = ws4.max_row + 1
        ws4.append([src["name"], src["type"], src["scope"], src["key_metrics"]])
        for c in range(1, 5):
            cell = ws4.cell(row=row_idx, column=c)
            cell.font = normal_font
            cell.border = thin_border
            cell.alignment = Alignment(vertical="center", wrap_text=True)

    # Auto-adjust column widths
    for ws in [ws1, ws2, ws3, ws4]:
        for col in ws.columns:
            max_len = 0
            col_letter = openpyxl.utils.get_column_letter(col[0].column)
            for cell in col:
                val_str = str(cell.value or "")
                max_len = max(max_len, min(len(val_str), 55))
            ws.column_dimensions[col_letter].width = max(max_len + 4, 15)

    buffer = io.BytesIO()
    wb.save(buffer)
    buffer.seek(0)
    return buffer.getvalue()

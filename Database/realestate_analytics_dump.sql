BEGIN TRANSACTION;
CREATE TABLE analyses (
	id INTEGER NOT NULL, 
	user_id INTEGER NOT NULL, 
	keyword VARCHAR(255) NOT NULL, 
	platforms JSON NOT NULL, 
	status VARCHAR(9), 
	total_posts INTEGER, 
	positive_count INTEGER, 
	negative_count INTEGER, 
	neutral_count INTEGER, 
	positive_pct FLOAT, 
	negative_pct FLOAT, 
	neutral_pct FLOAT, 
	avg_sentiment_score FLOAT, 
	top_keywords JSON, 
	trend_data JSON, 
	platform_distribution JSON, 
	ai_summary TEXT, 
	ai_recommendations JSON, 
	crisis_detected INTEGER, 
	created_at DATETIME, 
	completed_at DATETIME, 
	PRIMARY KEY (id), 
	FOREIGN KEY(user_id) REFERENCES users (id)
);
INSERT INTO "analyses" VALUES(1,2,'Vinhomes Grand Park','["facebook", "twitter", "forum"]','COMPLETED',85,58,12,15,68.2,14.1,17.7,0.48,'[{"text": "ti\u1ec7n \u00edch", "value": 48}, {"text": "c\u00f4ng vi\u00ean 36ha", "value": 42}, {"text": "vinbus", "value": 35}, {"text": "vincom mega mall", "value": 31}, {"text": "v\u1ecb tr\u00ed", "value": 28}, {"text": "kh\u00f4ng gian xanh", "value": 25}, {"text": "h\u1ea1 t\u1ea7ng", "value": 22}, {"text": "ph\u00ed qu\u1ea3n l\u00fd", "value": 18}, {"text": "k\u1eb9t xe", "value": 14}, {"text": "gi\u00e1 b\u00e1n", "value": 30}, {"text": "cho thu\u00ea", "value": 26}, {"text": "\u0111\u1ea7u t\u01b0", "value": 24}]','[{"date": "2026-10-19", "positive": 4, "negative": 1, "neutral": 1, "total": 6}, {"date": "2026-10-20", "positive": 5, "negative": 0, "neutral": 1, "total": 7}, {"date": "2026-10-21", "positive": 6, "negative": 0, "neutral": 1, "total": 8}, {"date": "2026-10-22", "positive": 4, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-23", "positive": 5, "negative": 1, "neutral": 1, "total": 7}, {"date": "2026-10-24", "positive": 6, "negative": 0, "neutral": 1, "total": 8}, {"date": "2026-10-25", "positive": 4, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-26", "positive": 5, "negative": 0, "neutral": 1, "total": 7}, {"date": "2026-10-27", "positive": 6, "negative": 1, "neutral": 1, "total": 8}, {"date": "2026-10-28", "positive": 4, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-29", "positive": 5, "negative": 0, "neutral": 1, "total": 7}, {"date": "2026-10-30", "positive": 6, "negative": 0, "neutral": 1, "total": 8}, {"date": "2026-10-31", "positive": 4, "negative": 1, "neutral": 1, "total": 6}, {"date": "2026-11-01", "positive": 5, "negative": 0, "neutral": 1, "total": 7}, {"date": "2026-11-02", "positive": 6, "negative": 0, "neutral": 1, "total": 8}]','{"facebook": 45, "forum": 25, "twitter": 15}','BÁO CÁO PHÂN TÍCH: VINHOMES GRAND PARK

Tổng quan: Đã thu thập và phân tích 85 bài đăng và bình luận từ Facebook, Diễn đàn BĐS và X.
Sắc thái dư luận: Rất tích cực (68.2% phản hồi tích cực, chỉ số sentiment 0.48/1.0).
Điểm mạnh được khen ngợi nhiều nhất: Đại công viên 36ha, hệ thống VinBus di chuyển thuận tiện, trường học Vinschool và TTTM Vincom Mega Mall mới khai trương.
Điểm trừ cần cải thiện: Khoảng cách di chuyển vào trung tâm quận 1 còn xa trong giờ cao điểm, phí dịch vụ một số phân khu được đánh giá là chưa đồng đều.','["Ti\u1ebfp t\u1ee5c truy\u1ec1n th\u00f4ng m\u1ea1nh v\u1ec1 tuy\u1ebfn \u0111\u01b0\u1eddng V\u00e0nh \u0110ai 3 k\u1ebft n\u1ed1i tr\u1ef1c ti\u1ebfp d\u1ef1 \u00e1n \u0111\u1ec3 gi\u1ea3i t\u1ecfa t\u00e2m l\u00fd lo ng\u1ea1i v\u1ec1 c\u1ef1 ly di chuy\u1ec3n.", "Ph\u00e1t huy c\u00e1c h\u00ecnh \u1ea3nh th\u1ef1c t\u1ebf v\u1ec1 ti\u1ec7n \u00edch s\u1ed1ng xanh v\u00e0 l\u1ec5 h\u1ed9i cu\u1ed1i tu\u1ea7n nh\u1eb1m thu h\u00fat gia \u0111\u00ecnh tr\u1ebb.", "T\u0103ng c\u01b0\u1eddng \u0111\u1ed9i ng\u0169 ch\u0103m s\u00f3c kh\u00e1ch h\u00e0ng t\u1ea1i c\u00e1c h\u1ed9i nh\u00f3m c\u01b0 d\u00e2n Facebook \u0111\u1ec3 gi\u1ea3i th\u00edch minh b\u1ea1ch bi\u1ec3u ph\u00ed qu\u1ea3n l\u00fd.", "\u0110\u1ea9y m\u1ea1nh c\u00e1c g\u00f3i \u01b0u \u0111\u00e3i t\u00e0i ch\u00ednh v\u00e0 h\u1ed7 tr\u1ee3 l\u00e3i su\u1ea5t cho ph\u00e2n khu c\u0103n h\u1ed9 s\u1eafp b\u00e0n giao."]',0,'2026-10-31 15:36:57.141283','2026-10-31 15:36:57.141283');
INSERT INTO "analyses" VALUES(2,2,'Đất nền Nhơn Trạch','["facebook", "forum"]','COMPLETED',92,18,52,22,19.6,56.5,23.9,-0.42,'[{"text": "ch\u1eadm b\u00e0n giao", "value": 54}, {"text": "s\u1ed5 \u0111\u1ecf", "value": 48}, {"text": "c\u1ea7u c\u00e1t l\u00e1i", "value": 45}, {"text": "ph\u00e1p l\u00fd", "value": 39}, {"text": "c\u1eaft l\u1ed7", "value": 36}, {"text": "h\u1ea1 t\u1ea7ng", "value": 30}, {"text": "quy ho\u1ea1ch", "value": 28}, {"text": "\u0111\u1ecdng v\u1ed1n", "value": 24}, {"text": "khi\u1ebfu n\u1ea1i", "value": 21}]','[{"date": "2026-10-19", "positive": 1, "negative": 3, "neutral": 1, "total": 5}, {"date": "2026-10-20", "positive": 1, "negative": 4, "neutral": 2, "total": 6}, {"date": "2026-10-21", "positive": 1, "negative": 5, "neutral": 1, "total": 7}, {"date": "2026-10-22", "positive": 1, "negative": 6, "neutral": 2, "total": 8}, {"date": "2026-10-23", "positive": 1, "negative": 3, "neutral": 1, "total": 5}, {"date": "2026-10-24", "positive": 1, "negative": 4, "neutral": 2, "total": 6}, {"date": "2026-10-25", "positive": 1, "negative": 5, "neutral": 1, "total": 7}, {"date": "2026-10-26", "positive": 1, "negative": 6, "neutral": 2, "total": 8}, {"date": "2026-10-27", "positive": 1, "negative": 3, "neutral": 1, "total": 5}, {"date": "2026-10-28", "positive": 1, "negative": 4, "neutral": 2, "total": 6}, {"date": "2026-10-29", "positive": 1, "negative": 5, "neutral": 1, "total": 7}, {"date": "2026-10-30", "positive": 1, "negative": 6, "neutral": 2, "total": 8}, {"date": "2026-10-31", "positive": 1, "negative": 3, "neutral": 1, "total": 5}, {"date": "2026-11-01", "positive": 1, "negative": 4, "neutral": 2, "total": 6}, {"date": "2026-11-02", "positive": 1, "negative": 5, "neutral": 1, "total": 7}]','{"facebook": 58, "forum": 34}','BÁO CÁO PHÂN TÍCH: ĐẤT NỀN NHƠN TRẠCH

CẢNH BÁO KHỦNG HOẢNG TRUYỀN THÔNG: Tỷ lệ phản hồi tiêu cực đạt mức 56.5% (vượt xa ngưỡng an toàn 40%).
Vấn đề nổi cộm: Nhà đầu tư bức xúc về việc chậm trễ cấp giấy chứng nhận quyền sử dụng đất (sổ đỏ) tại nhiều phân lô, hạ tầng một số khu vực chưa hoàn thiện như cam kết và thông tin về tiến độ thi công Cầu Cát Lái liên tục bị hoãn.
Tâm lý thị trường: Làn sóng đăng bài "cắt lỗ 20-30%", khiếu nại chủ đầu tư xuất hiện dày đặc trên các nhóm BĐS Đồng Nai.','["Kh\u1ea9n c\u1ea5p: T\u1ed5 ch\u1ee9c h\u1ecdp \u0111\u1ed1i tho\u1ea1i tr\u1ef1c ti\u1ebfp v\u1edbi c\u00e1c nh\u00e0 \u0111\u1ea7u t\u01b0 \u0111\u1ec3 c\u1eadp nh\u1eadt ti\u1ebfn tr\u00ecnh c\u1ea5p s\u1ed5 v\u00e0 gi\u1ea3i \u0111\u00e1p kh\u00fac m\u1eafc.", "Ch\u1ee7 \u0111\u1ed9ng truy\u1ec1n th\u00f4ng th\u00f4ng tin ph\u00e1p l\u00fd minh b\u1ea1ch, tr\u00e1nh \u0111\u1ec3 c\u00e1c tin \u0111\u1ed3n ti\u00eau c\u1ef1c lan truy\u1ec1n tr\u00ean c\u00e1c di\u1ec5n \u0111\u00e0n B\u0110S.", "C\u1eed \u0111\u1ed9i ng\u0169 k\u1ef9 thu\u1eadt ho\u00e0n thi\u1ec7n c\u00e1c h\u1ea1ng m\u1ee5c \u0111\u01b0\u1eddng giao th\u00f4ng, v\u1ec9a h\u00e8 v\u00e0 \u0111i\u1ec7n n\u01b0\u1edbc t\u1ea1i c\u00e1c khu v\u1ef1c \u0111\u00e3 cam k\u1ebft.", "Ki\u1ec3m so\u00e1t ph\u00e1t ng\u00f4n c\u1ee7a \u0111\u1ed9i ng\u0169 m\u00f4i gi\u1edbi, ng\u0103n ch\u1eb7n vi\u1ec7c \u0111\u01b0a th\u00f4ng tin sai l\u1ec7ch v\u1ec1 th\u1eddi gian kh\u1edfi c\u00f4ng c\u1ea7u C\u00e1t L\u00e1i."]',1,'2026-11-01 15:36:57.141283','2026-11-01 15:36:57.141283');
INSERT INTO "analyses" VALUES(3,2,'Masteri Centre Point','["facebook", "twitter", "forum"]','COMPLETED',65,48,7,10,73.8,10.8,15.4,0.54,'[{"text": "n\u1ed9i th\u1ea5t cao c\u1ea5p", "value": 38}, {"text": "b\u00e0n giao \u0111\u1eb9p", "value": 34}, {"text": "ti\u00eau chu\u1ea9n 5 sao", "value": 29}, {"text": "masterise homes", "value": 27}, {"text": "s\u1ea3nh sang tr\u1ecdng", "value": 24}, {"text": "h\u1ed3 b\u01a1i phi thuy\u1ec1n", "value": 22}, {"text": "gi\u00e1 cao", "value": 16}]','[{"date": "2026-10-19", "positive": 3, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-10-20", "positive": 4, "negative": 0, "neutral": 1, "total": 5}, {"date": "2026-10-21", "positive": 5, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-22", "positive": 3, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-10-23", "positive": 4, "negative": 0, "neutral": 1, "total": 5}, {"date": "2026-10-24", "positive": 5, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-25", "positive": 3, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-10-26", "positive": 4, "negative": 0, "neutral": 1, "total": 5}, {"date": "2026-10-27", "positive": 5, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-28", "positive": 3, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-10-29", "positive": 4, "negative": 0, "neutral": 1, "total": 5}, {"date": "2026-10-30", "positive": 5, "negative": 0, "neutral": 1, "total": 6}, {"date": "2026-10-31", "positive": 3, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-11-01", "positive": 4, "negative": 0, "neutral": 1, "total": 5}, {"date": "2026-11-02", "positive": 5, "negative": 0, "neutral": 1, "total": 6}]','{"facebook": 38, "forum": 18, "twitter": 9}','BÁO CÁO PHÂN TÍCH: MASTERI CENTRE POINT

Sắc thái dư luận: Rất tích cực (73.8% phản hồi tích cực, chỉ số sentiment 0.54/1.0).
Đánh giá từ cư dân: Chất lượng hoàn thiện nội thất (Hafele, Kohler) và tiện ích nội khu Compound khép kín nhận được phản hồi vượt kỳ vọng.
Rào cản chính: Mức giá bán thuộc phân khúc cao cấp (từ 65 - 75 triệu/m2) nên thanh khoản giao dịch thứ cấp đòi hỏi khách hàng có tài chính vững chắc.','["T\u1eadn d\u1ee5ng ph\u1ea3n h\u1ed3i t\u00edch c\u1ef1c c\u1ee7a c\u00e1c c\u01b0 d\u00e2n nh\u1eadn nh\u00e0 th\u1ef1c t\u1ebf \u0111\u1ec3 s\u1ea3n xu\u1ea5t video review ch\u00e2n th\u1ef1c tr\u00ean TikTok v\u00e0 YouTube.", "Nh\u1ea5n m\u1ea1nh ti\u00eau chu\u1ea9n qu\u1ea3n l\u00fd qu\u1ed1c t\u1ebf v\u01b0\u1ee3t tr\u1ed9i so v\u1edbi c\u00e1c ph\u00e2n khu l\u00e2n c\u1eadn.", "T\u1ed5 ch\u1ee9c c\u00e1c s\u1ef1 ki\u1ec7n tr\u1ea3i nghi\u1ec7m th\u1ef1c t\u1ebf kh\u00f4ng gian s\u1ed1ng t\u1ea1i s\u1ea3nh Lounge v\u00e0 h\u1ed3 b\u01a1i t\u1ea7ng ti\u1ec7n \u00edch."]',0,'2026-10-30 15:36:57.141283','2026-10-30 15:36:57.141283');
INSERT INTO "analyses" VALUES(4,2,'The Global City','["facebook", "forum"]','COMPLETED',60,20,16,24,33.3,26.7,40.0,-0.0115,'[]','[{"date": "2026-10-04", "positive": 0, "negative": 1, "neutral": 2, "total": 3}, {"date": "2026-10-05", "positive": 0, "negative": 2, "neutral": 2, "total": 4}, {"date": "2026-10-06", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-07", "positive": 1, "negative": 1, "neutral": 2, "total": 4}, {"date": "2026-10-08", "positive": 1, "negative": 1, "neutral": 1, "total": 3}, {"date": "2026-10-09", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-10", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-11", "positive": 0, "negative": 0, "neutral": 2, "total": 2}, {"date": "2026-10-12", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-13", "positive": 1, "negative": 1, "neutral": 1, "total": 3}, {"date": "2026-10-14", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-15", "positive": 2, "negative": 0, "neutral": 0, "total": 2}, {"date": "2026-10-16", "positive": 0, "negative": 2, "neutral": 0, "total": 2}, {"date": "2026-10-17", "positive": 1, "negative": 0, "neutral": 1, "total": 2}, {"date": "2026-10-18", "positive": 2, "negative": 0, "neutral": 0, "total": 2}, {"date": "2026-10-19", "positive": 1, "negative": 0, "neutral": 1, "total": 2}, {"date": "2026-10-20", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-10-21", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-10-23", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-24", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-10-25", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-27", "positive": 4, "negative": 0, "neutral": 0, "total": 4}, {"date": "2026-10-28", "positive": 1, "negative": 1, "neutral": 3, "total": 5}, {"date": "2026-10-30", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-31", "positive": 0, "negative": 0, "neutral": 2, "total": 2}, {"date": "2026-11-01", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-11-02", "positive": 0, "negative": 0, "neutral": 2, "total": 2}]','{"facebook": 30, "forum": 30}','📊 **BÁO CÁO PHÂN TÍCH DỰ ÁN: THE GLOBAL CITY**

🔍 **Tổng quan**: AI đã phân tích **60 bài đăng** từ: Facebook (30 bài), Forum (30 bài).

📈 **Xu hướng cảm xúc**: Dư luận về ''The Global City'' đang ở mức **tương đối tích cực** (chỉ số trung bình: -0.01 / thang -1 đến +1).
- ✅ Tích cực: 33.3% (20 bài)
- ❌ Tiêu cực: 26.7% (16 bài)
- ⚪ Trung lập: 40.0% (24 bài)

💬 **Đánh giá**: Dự án nhìn chung được đánh giá tốt, nhưng vẫn còn ý kiến tiêu cực cần chú ý.

⚠️ **Vấn đề nổi cộm**: **tiến độ & bàn giao** (11 phản ánh), **phí dịch vụ** (5 phản ánh), **chất lượng xây dựng** (3 phản ánh).','["\ud83d\udcc5 T\u1ed5 ch\u1ee9c livestream c\u1eadp nh\u1eadt ti\u1ebfn \u0111\u1ed9 x\u00e2y d\u1ef1ng minh b\u1ea1ch cho c\u01b0 d\u00e2n v\u00e0 kh\u00e1ch h\u00e0ng.", "\ud83d\udd27 C\u1eed \u0111\u1ed9i k\u1ef9 thu\u1eadt ki\u1ec3m tra v\u00e0 kh\u1eafc ph\u1ee5c ngay s\u1ef1 c\u1ed1, c\u00f4ng b\u1ed1 cam k\u1ebft ch\u1ea5t l\u01b0\u1ee3ng ch\u00ednh th\u1ee9c.", "\ud83d\udcb0 T\u1ed5 ch\u1ee9c h\u1ecdp c\u01b0 d\u00e2n \u0111\u1ec3 gi\u1ea3i th\u00edch c\u01a1 c\u1ea5u ph\u00ed v\u00e0 l\u1eafng nghe ph\u1ea3n h\u1ed3i.", "\ud83d\udcf1 Facebook l\u00e0 k\u00eanh ch\u1ee7 \u0111\u1ea1o. T\u0103ng c\u01b0\u1eddng t\u01b0\u01a1ng t\u00e1c trong Facebook Groups BDS \u0111\u1ecba ph\u01b0\u01a1ng.", "\ud83d\udcca Thi\u1ebft l\u1eadp theo d\u00f5i sentiment t\u1ef1 \u0111\u1ed9ng h\u00e0ng tu\u1ea7n cho t\u1eeb kh\u00f3a ''The Global City''."]',0,'2026-11-02 15:38:07.960760','2026-11-02 15:38:12.535658');
INSERT INTO "analyses" VALUES(5,2,'Đất nền Long Thành','["facebook", "twitter", "forum"]','COMPLETED',60,16,24,20,26.7,40.0,33.3,-0.0145,'[]','[{"date": "2026-10-03", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-04", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-05", "positive": 0, "negative": 1, "neutral": 2, "total": 3}, {"date": "2026-10-06", "positive": 0, "negative": 2, "neutral": 0, "total": 2}, {"date": "2026-10-07", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-08", "positive": 2, "negative": 1, "neutral": 1, "total": 4}, {"date": "2026-10-09", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-10-10", "positive": 2, "negative": 0, "neutral": 0, "total": 2}, {"date": "2026-10-12", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-13", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-14", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-15", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-10-16", "positive": 0, "negative": 2, "neutral": 1, "total": 3}, {"date": "2026-10-17", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-18", "positive": 1, "negative": 1, "neutral": 1, "total": 3}, {"date": "2026-10-19", "positive": 1, "negative": 1, "neutral": 3, "total": 5}, {"date": "2026-10-20", "positive": 0, "negative": 0, "neutral": 2, "total": 2}, {"date": "2026-10-21", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-22", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-23", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-24", "positive": 1, "negative": 2, "neutral": 3, "total": 6}, {"date": "2026-10-25", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-26", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-27", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-29", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-10-30", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-10-31", "positive": 1, "negative": 1, "neutral": 1, "total": 3}, {"date": "2026-11-01", "positive": 1, "negative": 0, "neutral": 1, "total": 2}, {"date": "2026-11-02", "positive": 0, "negative": 2, "neutral": 0, "total": 2}]','{"facebook": 20, "twitter": 20, "forum": 20}','📊 **BÁO CÁO PHÂN TÍCH DỰ ÁN: ĐẤT NỀN LONG THÀNH**

🔍 **Tổng quan**: AI đã phân tích **60 bài đăng** từ: Facebook (20 bài), Twitter (20 bài), Forum (20 bài).

📈 **Xu hướng cảm xúc**: Dư luận về ''Đất nền Long Thành'' đang ở mức **thiên về tiêu cực** (chỉ số trung bình: -0.01 / thang -1 đến +1).
- ✅ Tích cực: 26.7% (16 bài)
- ❌ Tiêu cực: 40.0% (24 bài)
- ⚪ Trung lập: 33.3% (20 bài)

💬 **Đánh giá**: Dự án có nhiều phản hồi tiêu cực hơn tích cực, cần điều chỉnh chiến lược truyền thông.

⚠️ **Vấn đề nổi cộm**: **tiến độ & bàn giao** (13 phản ánh), **phí dịch vụ** (5 phản ánh), **chất lượng xây dựng** (1 phản ánh).

🚨 **CẢNH BÁO KHỦNG HOẢNG**: Tỷ lệ tiêu cực vượt 40.0%! Cần kích hoạt kế hoạch xử lý khủng hoảng truyền thông ngay lập tức!','["\ud83d\udea8 Kh\u1ea9n c\u1ea5p: K\u00edch ho\u1ea1t \u0111\u1ed9i ng\u0169 PR x\u1eed l\u00fd kh\u1ee7ng ho\u1ea3ng. T\u1ef7 l\u1ec7 ti\u00eau c\u1ef1c \u0111\u1ea1t 40.0%.", "\ud83d\udcc5 T\u1ed5 ch\u1ee9c livestream c\u1eadp nh\u1eadt ti\u1ebfn \u0111\u1ed9 x\u00e2y d\u1ef1ng minh b\u1ea1ch cho c\u01b0 d\u00e2n v\u00e0 kh\u00e1ch h\u00e0ng.", "\ud83d\udd27 C\u1eed \u0111\u1ed9i k\u1ef9 thu\u1eadt ki\u1ec3m tra v\u00e0 kh\u1eafc ph\u1ee5c ngay s\u1ef1 c\u1ed1, c\u00f4ng b\u1ed1 cam k\u1ebft ch\u1ea5t l\u01b0\u1ee3ng ch\u00ednh th\u1ee9c.", "\ud83d\udcb0 T\u1ed5 ch\u1ee9c h\u1ecdp c\u01b0 d\u00e2n \u0111\u1ec3 gi\u1ea3i th\u00edch c\u01a1 c\u1ea5u ph\u00ed v\u00e0 l\u1eafng nghe ph\u1ea3n h\u1ed3i.", "\ud83d\udcca Thi\u1ebft l\u1eadp theo d\u00f5i sentiment t\u1ef1 \u0111\u1ed9ng h\u00e0ng tu\u1ea7n cho t\u1eeb kh\u00f3a ''\u0110\u1ea5t n\u1ec1n Long Th\u00e0nh''."]',1,'2026-11-02 15:41:37.771425','2026-11-02 15:41:42.288201');
INSERT INTO "analyses" VALUES(6,4,'vinhome','["twitter", "forum", "facebook"]','COMPLETED',60,23,22,15,38.3,36.7,25.0,-0.0066,'[]','[{"date": "2026-10-27", "positive": 1, "negative": 2, "neutral": 2, "total": 5}, {"date": "2026-10-28", "positive": 0, "negative": 0, "neutral": 2, "total": 2}, {"date": "2026-10-29", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-10-30", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-10-31", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-11-01", "positive": 0, "negative": 1, "neutral": 1, "total": 2}, {"date": "2026-11-02", "positive": 4, "negative": 1, "neutral": 0, "total": 5}, {"date": "2026-11-03", "positive": 3, "negative": 1, "neutral": 1, "total": 5}, {"date": "2026-11-04", "positive": 1, "negative": 0, "neutral": 1, "total": 2}, {"date": "2026-11-05", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-11-06", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-11-07", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-11-08", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-11-09", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-11-10", "positive": 0, "negative": 2, "neutral": 2, "total": 4}, {"date": "2026-11-12", "positive": 2, "negative": 1, "neutral": 0, "total": 3}, {"date": "2026-11-14", "positive": 3, "negative": 2, "neutral": 0, "total": 5}, {"date": "2026-11-15", "positive": 0, "negative": 0, "neutral": 1, "total": 1}, {"date": "2026-11-17", "positive": 3, "negative": 0, "neutral": 1, "total": 4}, {"date": "2026-11-18", "positive": 0, "negative": 0, "neutral": 2, "total": 2}, {"date": "2026-11-19", "positive": 1, "negative": 0, "neutral": 0, "total": 1}, {"date": "2026-11-20", "positive": 0, "negative": 1, "neutral": 0, "total": 1}, {"date": "2026-11-21", "positive": 1, "negative": 1, "neutral": 0, "total": 2}, {"date": "2026-11-23", "positive": 0, "negative": 2, "neutral": 0, "total": 2}, {"date": "2026-11-24", "positive": 0, "negative": 2, "neutral": 1, "total": 3}]','{"twitter": 20, "forum": 20, "facebook": 20}','📊 **BÁO CÁO PHÂN TÍCH DỰ ÁN: VINHOME**

🔍 **Tổng quan**: AI đã phân tích **60 bài đăng** từ: Twitter (20 bài), Forum (20 bài), Facebook (20 bài).

📈 **Xu hướng cảm xúc**: Dư luận về ''vinhome'' đang ở mức **tương đối tích cực** (chỉ số trung bình: -0.01 / thang -1 đến +1).
- ✅ Tích cực: 38.3% (23 bài)
- ❌ Tiêu cực: 36.7% (22 bài)
- ⚪ Trung lập: 25.0% (15 bài)

💬 **Đánh giá**: Dự án nhìn chung được đánh giá tốt, nhưng vẫn còn ý kiến tiêu cực cần chú ý.

⚠️ **Vấn đề nổi cộm**: **tiến độ & bàn giao** (14 phản ánh), **phí dịch vụ** (4 phản ánh), **chất lượng xây dựng** (2 phản ánh).','["\ud83d\udcc5 T\u1ed5 ch\u1ee9c livestream c\u1eadp nh\u1eadt ti\u1ebfn \u0111\u1ed9 x\u00e2y d\u1ef1ng minh b\u1ea1ch cho c\u01b0 d\u00e2n v\u00e0 kh\u00e1ch h\u00e0ng.", "\ud83d\udd27 C\u1eed \u0111\u1ed9i k\u1ef9 thu\u1eadt ki\u1ec3m tra v\u00e0 kh\u1eafc ph\u1ee5c ngay s\u1ef1 c\u1ed1, c\u00f4ng b\u1ed1 cam k\u1ebft ch\u1ea5t l\u01b0\u1ee3ng ch\u00ednh th\u1ee9c.", "\ud83d\udcb0 T\u1ed5 ch\u1ee9c h\u1ecdp c\u01b0 d\u00e2n \u0111\u1ec3 gi\u1ea3i th\u00edch c\u01a1 c\u1ea5u ph\u00ed v\u00e0 l\u1eafng nghe ph\u1ea3n h\u1ed3i.", "\ud83d\udcca Thi\u1ebft l\u1eadp theo d\u00f5i sentiment t\u1ef1 \u0111\u1ed9ng h\u00e0ng tu\u1ea7n cho t\u1eeb kh\u00f3a ''vinhome''."]',0,'2026-11-25 06:54:06.385615','2026-11-25 06:54:10.664970');
CREATE TABLE analysis_posts (
	id INTEGER NOT NULL, 
	analysis_id INTEGER NOT NULL, 
	platform VARCHAR(100) NOT NULL, 
	content TEXT NOT NULL, 
	author VARCHAR(255), 
	url VARCHAR(500), 
	likes INTEGER, 
	comments INTEGER, 
	shares INTEGER, 
	sentiment VARCHAR(20) NOT NULL, 
	sentiment_score FLOAT, 
	posted_at DATETIME, 
	collected_at DATETIME, 
	PRIMARY KEY (id), 
	FOREIGN KEY(analysis_id) REFERENCES analyses (id)
);
INSERT INTO "analysis_posts" VALUES(1,1,'facebook','Công viên 36ha Vinhomes Grand Park cuối tuần đông vui dã man, không khí trong lành rất thích hợp cho gia đình có con nhỏ.','Hoàng Minh Trí',NULL,240,45,24,'positive',0.85,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147350');
INSERT INTO "analysis_posts" VALUES(2,1,'facebook','Căn 2PN The Origami bàn giao full nội thất, view nội khu vườn Nhật siêu đẹp. Anh chị quan tâm inbox xem nhà ngay nhé!','Thanh Vân BĐS',NULL,88,12,8,'positive',0.72,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147352');
INSERT INTO "analysis_posts" VALUES(3,1,'forum','Đi xe VinBus từ Grand Park về Q1 êm ru mà đỡ mệt mỏi cảnh chen chúc kẹt xe. Điểm cộng lớn cho hạ tầng giao thông xanh.','NguyenKhang_Otofun',NULL,56,19,5,'positive',0.65,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147353');
INSERT INTO "analysis_posts" VALUES(4,1,'forum','Đường Nguyễn Xiển đoạn vào dự án mấy hôm mưa to vẫn hơi ngập nhẹ và bụi, mong chủ đầu tư sớm mở rộng đường.','MinhAnh_BDS',NULL,32,8,3,'negative',-0.45,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147353');
INSERT INTO "analysis_posts" VALUES(5,1,'twitter','Vinhomes Grand Park ghi nhận lượng giao dịch thứ cấp tăng 25% trong quý này. Nhu cầu thuê căn hộ đang phục hồi mạnh.','InvestVN',NULL,115,14,11,'positive',0.58,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147354');
INSERT INTO "analysis_posts" VALUES(6,1,'facebook','Ban quản lý cần kiểm soát chặt chẽ hơn việc gửi xe ở hầm block S5, giờ cao điểm tìm chỗ đỗ khá bất tiện.','Ngọc Diệp',NULL,41,22,4,'negative',-0.38,'2026-11-01 15:36:57.141283','2026-11-02 15:36:57.147354');
INSERT INTO "analysis_posts" VALUES(7,2,'facebook','Mua đất dự án ở xã Long Thọ từ 2021 đến nay vẫn chưa thấy sổ đâu, chủ đầu tư hứa hẹn hết lần này đến lần khác!','Lê Tuấn Dũng',NULL,180,74,18,'negative',-0.82,'2026-11-01 21:36:57.141283','2026-11-02 15:36:57.151548');
INSERT INTO "analysis_posts" VALUES(8,2,'forum','Nhơn Trạch tiềm năng dài hạn nhưng ngắn hạn nhà đầu tư lướt sóng dùng đòn bẩy ngân hàng đang phải gồng lỗ rất nặng.','BDS_DongNai_Expert',NULL,92,33,9,'negative',-0.55,'2026-11-01 21:36:57.141283','2026-11-02 15:36:57.151552');
INSERT INTO "analysis_posts" VALUES(9,2,'facebook','Cần bán gấp lô đất thổ cư 100m2 gần khu công nghiệp Nhơn Trạch, hạ giá 200 triệu để thu hồi vốn trả nợ ngân hàng.','Phạm Thị Loan',NULL,34,15,3,'neutral',0.02,'2026-11-01 21:36:57.141283','2026-11-02 15:36:57.151552');
INSERT INTO "analysis_posts" VALUES(10,2,'forum','Cầu Phước Khánh nối Nhơn Trạch - Nhà Bè đang đẩy nhanh tiến độ, hy vọng sớm thông xe tạo cú hích giao thông.','KienThanh_Vn',NULL,64,18,6,'positive',0.61,'2026-11-01 21:36:57.141283','2026-11-02 15:36:57.151552');
INSERT INTO "analysis_posts" VALUES(11,4,'facebook','The Global City bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Kiều Thị Uyên','https://facebook.com/post/144441',706,47,14,'negative',-0.36,'2026-10-21 01:33:08.030714','2026-11-02 15:38:12.541356');
INSERT INTO "analysis_posts" VALUES(12,4,'facebook','The Global City bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Trịnh Minh Phúc','https://facebook.com/post/239058',118,32,3,'negative',-0.36,'2026-10-24 17:33:08.123466','2026-11-02 15:38:12.541362');
INSERT INTO "analysis_posts" VALUES(13,4,'facebook','Cư dân The Global City bức xúc về việc ban quản lý tăng phí giữ xe đột ngột không báo trước.','Trịnh Minh Phúc','https://facebook.com/post/161174',773,97,56,'negative',-0.9174,'2026-10-05 18:05:08.170961','2026-11-02 15:38:12.541362');
INSERT INTO "analysis_posts" VALUES(14,4,'facebook','Cư dân The Global City bức xúc về việc ban quản lý tăng phí giữ xe đột ngột không báo trước.','Đỗ Thị Mai','https://facebook.com/post/708009',228,66,74,'negative',-0.9174,'2026-10-06 11:54:08.264226','2026-11-02 15:38:12.541363');
INSERT INTO "analysis_posts" VALUES(15,4,'facebook','The Global City đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.','Nguyễn Văn An','https://facebook.com/post/204896',56,128,0,'neutral',0.0,'2026-10-31 22:30:08.326960','2026-11-02 15:38:12.541363');
INSERT INTO "analysis_posts" VALUES(16,4,'facebook','Môi giới The Global City gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Trịnh Minh Phúc','https://facebook.com/post/406890',626,39,76,'neutral',0.0,'2026-11-02 11:47:08.404672','2026-11-02 15:38:12.541364');
INSERT INTO "analysis_posts" VALUES(17,4,'facebook','Sắp ra mắt phân khu mới The Global City với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Cao Văn Sơn','https://facebook.com/post/732826',577,38,57,'neutral',0.0,'2026-10-31 12:18:08.450682','2026-11-02 15:38:12.541364');
INSERT INTO "analysis_posts" VALUES(18,4,'facebook','The Global City nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Vũ Minh Long','https://facebook.com/post/614003',386,38,29,'positive',0.36,'2026-10-28 17:59:08.512137','2026-11-02 15:38:12.541364');
INSERT INTO "analysis_posts" VALUES(19,4,'facebook','The Global City bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Kiều Thị Uyên','https://facebook.com/post/963290',458,95,63,'negative',-0.36,'2026-10-12 13:41:08.605159','2026-11-02 15:38:12.541364');
INSERT INTO "analysis_posts" VALUES(20,4,'facebook','Chính sách thanh toán linh hoạt của The Global City rất tốt. Lãi suất hỗ trợ hợp lý.','Trịnh Minh Phúc','https://facebook.com/post/515010',724,149,13,'positive',0.18,'2026-10-07 12:08:08.666291','2026-11-02 15:38:12.541365');
INSERT INTO "analysis_posts" VALUES(21,4,'facebook','The Global City nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Trần Thị Bích','https://facebook.com/post/801516',731,89,0,'positive',0.36,'2026-10-27 12:13:08.727830','2026-11-02 15:38:12.541365');
INSERT INTO "analysis_posts" VALUES(22,4,'facebook','Vừa ký hợp đồng mua đất The Global City! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Đỗ Thị Mai','https://facebook.com/post/835761',447,144,16,'positive',0.36,'2026-10-12 10:56:08.775398','2026-11-02 15:38:12.541366');
INSERT INTO "analysis_posts" VALUES(23,4,'facebook','Sắp ra mắt phân khu mới The Global City với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Cao Văn Sơn','https://facebook.com/post/898229',644,116,6,'neutral',0.0,'2026-10-17 01:53:08.851556','2026-11-02 15:38:12.541366');
INSERT INTO "analysis_posts" VALUES(24,4,'facebook','Ai đang tìm hiểu The Global City không? Mình vừa xem trực tiếp, view đẹp nhưng giá hơi cao.','Phạm Minh Đức','https://facebook.com/post/920157',206,50,64,'positive',0.18,'2026-10-08 10:16:08.924166','2026-11-02 15:38:12.541366');
INSERT INTO "analysis_posts" VALUES(25,4,'facebook','Môi giới The Global City gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Trịnh Minh Phúc','https://facebook.com/post/204230',446,73,29,'neutral',0.0,'2026-11-02 13:39:09.000843','2026-11-02 15:38:12.541367');
INSERT INTO "analysis_posts" VALUES(26,4,'facebook','Môi giới The Global City gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Trần Thị Bích','https://facebook.com/post/537457',247,112,34,'neutral',0.0,'2026-10-04 19:18:09.093288','2026-11-02 15:38:12.541368');
INSERT INTO "analysis_posts" VALUES(27,4,'facebook','Vừa ký hợp đồng mua đất The Global City! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Ngô Xuân Nam','https://facebook.com/post/182750',358,80,51,'positive',0.36,'2026-10-06 16:02:09.139363','2026-11-02 15:38:12.541368');
INSERT INTO "analysis_posts" VALUES(28,4,'facebook','Vừa ký hợp đồng mua đất The Global City! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Phạm Minh Đức','https://facebook.com/post/334610',340,38,12,'positive',0.36,'2026-10-10 03:35:09.185431','2026-11-02 15:38:12.541368');
INSERT INTO "analysis_posts" VALUES(29,4,'facebook','The Global City có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Trần Thị Bích','https://facebook.com/post/338454',408,7,8,'neutral',0.0,'2026-10-28 12:23:09.258169','2026-11-02 15:38:12.541369');
INSERT INTO "analysis_posts" VALUES(30,4,'facebook','Mua căn hộ The Global City được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Lê Hoàng Cường','https://facebook.com/post/523476',131,136,79,'negative',-0.18,'2026-10-16 01:00:09.319347','2026-11-02 15:38:12.541369');
INSERT INTO "analysis_posts" VALUES(31,4,'facebook','The Global City đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.','Kiều Thị Uyên','https://facebook.com/post/486102',73,59,40,'neutral',0.0,'2026-10-20 04:53:09.368414','2026-11-02 15:38:12.541370');
INSERT INTO "analysis_posts" VALUES(32,4,'facebook','Ai đang tìm hiểu The Global City không? Mình vừa xem trực tiếp, view đẹp nhưng giá hơi cao.','Phạm Minh Đức','https://facebook.com/post/283630',678,111,71,'positive',0.18,'2026-10-18 15:26:09.428373','2026-11-02 15:38:12.541370');
INSERT INTO "analysis_posts" VALUES(33,4,'facebook','Chính sách thanh toán linh hoạt của The Global City rất tốt. Lãi suất hỗ trợ hợp lý.','Đặng Quốc Hùng','https://facebook.com/post/388348',539,128,72,'positive',0.18,'2026-10-13 12:52:09.490164','2026-11-02 15:38:12.541370');
INSERT INTO "analysis_posts" VALUES(34,4,'facebook','Chính sách thanh toán linh hoạt của The Global City rất tốt. Lãi suất hỗ trợ hợp lý.','Trịnh Minh Phúc','https://facebook.com/post/719141',696,27,70,'positive',0.18,'2026-10-15 06:58:09.568476','2026-11-02 15:38:12.541371');
INSERT INTO "analysis_posts" VALUES(35,4,'facebook','Vừa ký hợp đồng mua đất The Global City! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Cao Văn Sơn','https://facebook.com/post/763912',704,142,39,'positive',0.36,'2026-10-27 08:18:09.645021','2026-11-02 15:38:12.541371');
INSERT INTO "analysis_posts" VALUES(36,4,'facebook','Mua căn hộ The Global City được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Đinh Thị Tâm','https://facebook.com/post/610259',121,100,73,'negative',-0.18,'2026-11-01 12:22:09.721781','2026-11-02 15:38:12.541372');
INSERT INTO "analysis_posts" VALUES(37,4,'facebook','Sắp ra mắt phân khu mới The Global City với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Bùi Thị Lan','https://facebook.com/post/880834',774,39,70,'neutral',0.0,'2026-10-05 00:03:09.799100','2026-11-02 15:38:12.541372');
INSERT INTO "analysis_posts" VALUES(38,4,'facebook','The Global City nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Lý Thị Quỳnh','https://facebook.com/post/465884',89,116,1,'positive',0.36,'2026-10-19 17:22:09.855343','2026-11-02 15:38:12.541372');
INSERT INTO "analysis_posts" VALUES(39,4,'facebook','Mua căn hộ The Global City được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Đặng Quốc Hùng','https://facebook.com/post/861747',789,98,8,'negative',-0.18,'2026-10-08 11:49:09.917180','2026-11-02 15:38:12.541373');
INSERT INTO "analysis_posts" VALUES(40,4,'facebook','Ai đang tìm hiểu The Global City không? Mình vừa xem trực tiếp, view đẹp nhưng giá hơi cao.','Đinh Thị Tâm','https://facebook.com/post/529474',124,87,69,'positive',0.18,'2026-10-27 15:24:09.980558','2026-11-02 15:38:12.541373');
INSERT INTO "analysis_posts" VALUES(41,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Phạm Minh Đức','https://forum.com/post/119173',359,52,42,'neutral',0.0,'2026-10-28 21:41:10.025908','2026-11-02 15:38:12.541374');
INSERT INTO "analysis_posts" VALUES(42,4,'forum','[Thông báo] Ngày bàn giao The Global City bị lùi thêm 6 tháng - cư dân phẫn nộ!','Nguyễn Văn An','https://forum.com/post/300868',7,31,10,'negative',-0.18,'2026-10-28 18:23:10.071965','2026-11-02 15:38:12.541374');
INSERT INTO "analysis_posts" VALUES(43,4,'forum','The Global City có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.','Đỗ Thị Mai','https://forum.com/post/361739',289,132,9,'positive',0.18,'2026-10-18 14:25:10.132372','2026-11-02 15:38:12.541374');
INSERT INTO "analysis_posts" VALUES(44,4,'forum','Hỏi anh chị về pháp lý The Global City - sổ đỏ đã về chưa?','Cao Văn Sơn','https://forum.com/post/921109',442,132,22,'neutral',0.0,'2026-10-13 21:38:10.194407','2026-11-02 15:38:12.541374');
INSERT INTO "analysis_posts" VALUES(45,4,'forum','[Thông báo] Ngày bàn giao The Global City bị lùi thêm 6 tháng - cư dân phẫn nộ!','Đặng Quốc Hùng','https://forum.com/post/395210',381,92,68,'negative',-0.18,'2026-10-05 03:50:10.272806','2026-11-02 15:38:12.541375');
INSERT INTO "analysis_posts" VALUES(46,4,'forum','The Global City có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.','Bùi Thị Lan','https://forum.com/post/379213',642,140,9,'positive',0.18,'2026-10-27 07:45:10.349176','2026-11-02 15:38:12.541375');
INSERT INTO "analysis_posts" VALUES(47,4,'forum','Ai biết thông tin chủ đầu tư The Global City? Muốn check uy tín trước khi xuống tiền.','Hoàng Thu Hà','https://forum.com/post/185868',555,84,74,'positive',0.18,'2026-10-09 03:22:10.394672','2026-11-02 15:38:12.541375');
INSERT INTO "analysis_posts" VALUES(48,4,'forum','Đánh giá công ty quản lý vận hành The Global City - Dịch vụ ngày càng đi xuống.','Bùi Thị Lan','https://forum.com/post/299266',186,29,56,'positive',0.3818,'2026-11-01 11:41:10.457241','2026-11-02 15:38:12.541376');
INSERT INTO "analysis_posts" VALUES(49,4,'forum','The Global City có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.','Ngô Xuân Nam','https://forum.com/post/742250',200,62,14,'positive',0.18,'2026-10-25 12:22:10.528333','2026-11-02 15:38:12.541376');
INSERT INTO "analysis_posts" VALUES(50,4,'forum','[Review thực tế] Sống tại The Global City 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Vũ Minh Long','https://forum.com/post/650687',314,135,65,'neutral',0.0,'2026-10-21 08:16:10.589383','2026-11-02 15:38:12.541376');
INSERT INTO "analysis_posts" VALUES(51,4,'forum','The Global City có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.','Đặng Quốc Hùng','https://forum.com/post/750897',563,48,33,'positive',0.18,'2026-10-15 20:18:10.661837','2026-11-02 15:38:12.541377');
INSERT INTO "analysis_posts" VALUES(52,4,'forum','[Thông báo] Ngày bàn giao The Global City bị lùi thêm 6 tháng - cư dân phẫn nộ!','Đỗ Thị Mai','https://forum.com/post/667707',85,13,9,'negative',-0.18,'2026-10-07 06:51:10.708526','2026-11-02 15:38:12.541377');
INSERT INTO "analysis_posts" VALUES(53,4,'forum','The Global City - Tiến độ xây dựng Block C cập nhật tháng này','Hoàng Thu Hà','https://forum.com/post/466256',109,56,75,'negative',-0.4404,'2026-10-23 10:40:10.798819','2026-11-02 15:38:12.541378');
INSERT INTO "analysis_posts" VALUES(54,4,'forum','Hỏi anh chị về pháp lý The Global City - sổ đỏ đã về chưa?','Kiều Thị Uyên','https://forum.com/post/958225',732,22,36,'neutral',0.0,'2026-10-04 17:21:10.861934','2026-11-02 15:38:12.541378');
INSERT INTO "analysis_posts" VALUES(55,4,'forum','Hỏi anh chị về pháp lý The Global City - sổ đỏ đã về chưa?','Vũ Minh Long','https://forum.com/post/418606',675,139,9,'neutral',0.0,'2026-10-28 18:44:10.923274','2026-11-02 15:38:12.541378');
INSERT INTO "analysis_posts" VALUES(56,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Đỗ Thị Mai','https://forum.com/post/478945',659,56,6,'neutral',0.0,'2026-10-08 01:55:10.987588','2026-11-02 15:38:12.541379');
INSERT INTO "analysis_posts" VALUES(57,4,'forum','The Global City - Tiến độ xây dựng Block C cập nhật tháng này','Lý Thị Quỳnh','https://forum.com/post/719655',439,50,70,'negative',-0.4404,'2026-10-20 01:40:11.062594','2026-11-02 15:38:12.541379');
INSERT INTO "analysis_posts" VALUES(58,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Bùi Thị Lan','https://forum.com/post/529887',614,75,2,'neutral',0.0,'2026-10-30 07:41:11.125392','2026-11-02 15:38:12.541379');
INSERT INTO "analysis_posts" VALUES(59,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Vũ Minh Long','https://forum.com/post/904214',727,20,72,'neutral',0.0,'2026-10-14 05:22:11.161751','2026-11-02 15:38:12.541380');
INSERT INTO "analysis_posts" VALUES(60,4,'forum','Kinh nghiệm vay ngân hàng mua căn hộ The Global City - Chia sẻ thực tế.','Hoàng Thu Hà','https://forum.com/post/146671',107,123,53,'neutral',0.0,'2026-10-11 07:37:11.238184','2026-11-02 15:38:12.541380');
INSERT INTO "analysis_posts" VALUES(61,4,'forum','[Cảnh báo] The Global City tăng phí gửi xe đột ngột không báo trước!','Phan Minh Tuấn','https://forum.com/post/582106',80,116,14,'negative',-0.36,'2026-10-13 14:12:11.299485','2026-11-02 15:38:12.541380');
INSERT INTO "analysis_posts" VALUES(62,4,'forum','Đánh giá công ty quản lý vận hành The Global City - Dịch vụ ngày càng đi xuống.','Trịnh Minh Phúc','https://forum.com/post/673924',267,73,38,'positive',0.3818,'2026-10-17 20:01:11.346635','2026-11-02 15:38:12.541381');
INSERT INTO "analysis_posts" VALUES(63,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Bùi Thị Lan','https://forum.com/post/304867',726,72,0,'neutral',0.0,'2026-10-11 06:54:11.425143','2026-11-02 15:38:12.541381');
INSERT INTO "analysis_posts" VALUES(64,4,'forum','[Cảnh báo] The Global City tăng phí gửi xe đột ngột không báo trước!','Đặng Quốc Hùng','https://forum.com/post/770966',171,110,19,'negative',-0.36,'2026-10-04 22:10:11.504425','2026-11-02 15:38:12.541382');
INSERT INTO "analysis_posts" VALUES(65,4,'forum','[Review thực tế] Sống tại The Global City 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Lê Hoàng Cường','https://forum.com/post/753449',739,134,37,'neutral',0.0,'2026-10-07 05:18:11.581762','2026-11-02 15:38:12.541382');
INSERT INTO "analysis_posts" VALUES(66,4,'forum','Kinh nghiệm vay ngân hàng mua căn hộ The Global City - Chia sẻ thực tế.','Đặng Quốc Hùng','https://forum.com/post/895507',466,107,14,'neutral',0.0,'2026-10-07 21:55:11.643213','2026-11-02 15:38:12.541382');
INSERT INTO "analysis_posts" VALUES(67,4,'forum','[Review thực tế] Sống tại The Global City 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Hoàng Thu Hà','https://forum.com/post/786934',577,138,65,'neutral',0.0,'2026-10-05 02:59:11.707087','2026-11-02 15:38:12.541382');
INSERT INTO "analysis_posts" VALUES(68,4,'forum','Hỏi anh chị về pháp lý The Global City - sổ đỏ đã về chưa?','Đặng Quốc Hùng','https://forum.com/post/433393',258,29,7,'neutral',0.0,'2026-10-24 21:53:11.754170','2026-11-02 15:38:12.541383');
INSERT INTO "analysis_posts" VALUES(69,4,'forum','[Cảnh báo] The Global City tăng phí gửi xe đột ngột không báo trước!','Phạm Minh Đức','https://forum.com/post/750311',57,28,3,'negative',-0.36,'2026-10-16 01:37:11.833118','2026-11-02 15:38:12.541383');
INSERT INTO "analysis_posts" VALUES(70,4,'forum','Tư vấn: Có nên đầu tư shophouse The Global City với mức giá hiện tại?','Trần Thị Bích','https://forum.com/post/505317',60,67,65,'neutral',0.0,'2026-10-19 10:23:11.911293','2026-11-02 15:38:12.541383');
INSERT INTO "analysis_posts" VALUES(71,5,'facebook','Đất nền Long Thành có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Lý Thị Quỳnh','https://facebook.com/post/778489',525,78,60,'neutral',0.0,'2026-10-18 04:00:37.828999','2026-11-02 15:41:42.291707');
INSERT INTO "analysis_posts" VALUES(72,5,'facebook','Vừa ký hợp đồng mua đất Đất nền Long Thành! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Đặng Quốc Hùng','https://facebook.com/post/507988',413,127,10,'positive',0.36,'2026-10-18 12:06:37.898384','2026-11-02 15:41:42.291710');
INSERT INTO "analysis_posts" VALUES(73,5,'facebook','Sắp ra mắt phân khu mới Đất nền Long Thành với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Phạm Minh Đức','https://facebook.com/post/954673',585,117,32,'neutral',0.0,'2026-10-09 05:36:37.941369','2026-11-02 15:41:42.291711');
INSERT INTO "analysis_posts" VALUES(74,5,'facebook','Chính sách thanh toán linh hoạt của Đất nền Long Thành rất tốt. Lãi suất hỗ trợ hợp lý.','Kiều Thị Uyên','https://facebook.com/post/166083',282,97,16,'positive',0.18,'2026-10-08 05:18:37.993331','2026-11-02 15:41:42.291711');
INSERT INTO "analysis_posts" VALUES(75,5,'facebook','Đất nền Long Thành có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Đặng Quốc Hùng','https://facebook.com/post/429948',164,21,9,'neutral',0.0,'2026-10-24 07:20:38.048588','2026-11-02 15:41:42.291712');
INSERT INTO "analysis_posts" VALUES(76,5,'facebook','Môi giới Đất nền Long Thành gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Đặng Quốc Hùng','https://facebook.com/post/228270',55,1,29,'neutral',0.0,'2026-10-19 09:19:38.095998','2026-11-02 15:41:42.291712');
INSERT INTO "analysis_posts" VALUES(77,5,'facebook','Mua căn hộ Đất nền Long Thành được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Hoàng Thu Hà','https://facebook.com/post/765121',14,24,13,'negative',-0.18,'2026-10-05 13:43:38.174406','2026-11-02 15:41:42.291712');
INSERT INTO "analysis_posts" VALUES(78,5,'facebook','Đất nền Long Thành nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Trịnh Minh Phúc','https://facebook.com/post/771630',478,73,52,'positive',0.36,'2026-11-01 13:22:38.217600','2026-11-02 15:41:42.291712');
INSERT INTO "analysis_posts" VALUES(79,5,'facebook','Đất nền Long Thành đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.','Bùi Thị Lan','https://facebook.com/post/857136',394,17,7,'neutral',0.0,'2026-10-24 22:42:38.295284','2026-11-02 15:41:42.291713');
INSERT INTO "analysis_posts" VALUES(80,5,'facebook','Mua căn hộ Đất nền Long Thành được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Nguyễn Văn An','https://facebook.com/post/788767',592,89,20,'negative',-0.18,'2026-10-16 12:42:38.342330','2026-11-02 15:41:42.291713');
INSERT INTO "analysis_posts" VALUES(81,5,'facebook','Sắp ra mắt phân khu mới Đất nền Long Thành với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Bùi Thị Lan','https://facebook.com/post/754411',350,80,34,'neutral',0.0,'2026-10-26 20:23:38.414617','2026-11-02 15:41:42.291714');
INSERT INTO "analysis_posts" VALUES(82,5,'facebook','Sắp ra mắt phân khu mới Đất nền Long Thành với nhiều ưu đãi. Ai quan tâm inbox mình nhé.','Trần Thị Bích','https://facebook.com/post/178972',212,82,20,'neutral',0.0,'2026-10-20 03:06:38.498951','2026-11-02 15:41:42.291714');
INSERT INTO "analysis_posts" VALUES(83,5,'facebook','Đất nền Long Thành bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Đinh Thị Tâm','https://facebook.com/post/163793',602,69,14,'negative',-0.36,'2026-10-23 04:01:38.582809','2026-11-02 15:41:42.291714');
INSERT INTO "analysis_posts" VALUES(84,5,'facebook','Đất nền Long Thành có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Nguyễn Văn An','https://facebook.com/post/339129',97,143,40,'neutral',0.0,'2026-10-20 17:34:38.660149','2026-11-02 15:41:42.291715');
INSERT INTO "analysis_posts" VALUES(85,5,'facebook','Đất nền Long Thành đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.','Lý Thị Quỳnh','https://facebook.com/post/482562',685,123,34,'neutral',0.0,'2026-10-19 11:11:38.747313','2026-11-02 15:41:42.291715');
INSERT INTO "analysis_posts" VALUES(86,5,'facebook','Đất nền Long Thành nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Ngô Xuân Nam','https://facebook.com/post/199772',64,30,61,'positive',0.36,'2026-10-10 07:59:38.798028','2026-11-02 15:41:42.291715');
INSERT INTO "analysis_posts" VALUES(87,5,'facebook','Ai đang tìm hiểu Đất nền Long Thành không? Mình vừa xem trực tiếp, view đẹp nhưng giá hơi cao.','Phan Minh Tuấn','https://facebook.com/post/384163',57,48,9,'positive',0.18,'2026-10-31 14:48:38.860994','2026-11-02 15:41:42.291716');
INSERT INTO "analysis_posts" VALUES(88,5,'facebook','Mua căn hộ Đất nền Long Thành được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Cao Văn Sơn','https://facebook.com/post/154547',102,55,23,'negative',-0.18,'2026-10-06 05:20:38.917332','2026-11-02 15:41:42.291716');
INSERT INTO "analysis_posts" VALUES(89,5,'facebook','Đất nền Long Thành nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Phan Minh Tuấn','https://facebook.com/post/404593',716,29,23,'positive',0.36,'2026-10-27 01:09:38.991294','2026-11-02 15:41:42.291716');
INSERT INTO "analysis_posts" VALUES(90,5,'facebook','Môi giới Đất nền Long Thành gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Nguyễn Văn An','https://facebook.com/post/614560',459,3,50,'neutral',0.0,'2026-10-16 23:27:39.067468','2026-11-02 15:41:42.291716');
INSERT INTO "analysis_posts" VALUES(91,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Lý Thị Quỳnh','https://twitter.com/post/469409',324,115,60,'positive',0.7423,'2026-10-10 11:34:39.128886','2026-11-02 15:41:42.291717');
INSERT INTO "analysis_posts" VALUES(92,5,'twitter','Cảnh báo: Đất nền Long Thành có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Đinh Thị Tâm','https://twitter.com/post/922830',189,0,20,'negative',-0.36,'2026-10-14 14:17:39.192023','2026-11-02 15:41:42.291717');
INSERT INTO "analysis_posts" VALUES(93,5,'twitter','Cảnh báo: Đất nền Long Thành có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Cao Văn Sơn','https://twitter.com/post/782688',32,82,1,'negative',-0.36,'2026-11-02 14:14:39.238943','2026-11-02 15:41:42.291717');
INSERT INTO "analysis_posts" VALUES(94,5,'twitter','Cư dân Đất nền Long Thành tập trung phản đối ban quản lý tính phí vô lý #BDS #KhieuNai','Vũ Minh Long','https://twitter.com/post/371489',299,11,9,'negative',-0.9174,'2026-10-31 14:06:39.300119','2026-11-02 15:41:42.291718');
INSERT INTO "analysis_posts" VALUES(95,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Vũ Minh Long','https://twitter.com/post/248895',477,44,55,'positive',0.7423,'2026-10-13 15:51:39.347503','2026-11-02 15:41:42.291718');
INSERT INTO "analysis_posts" VALUES(96,5,'twitter','Cảnh báo: Đất nền Long Thành có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Trần Thị Bích','https://twitter.com/post/312263',433,91,36,'negative',-0.36,'2026-10-13 05:56:39.433079','2026-11-02 15:41:42.291718');
INSERT INTO "analysis_posts" VALUES(97,5,'twitter','Tiến độ Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!','Trần Thị Bích','https://twitter.com/post/832606',705,143,29,'negative',-0.18,'2026-10-04 17:20:39.481823','2026-11-02 15:41:42.291718');
INSERT INTO "analysis_posts" VALUES(98,5,'twitter','Đất nền Long Thành mở bán block mới với ưu đãi lãi suất 0% 18 tháng. Cơ hội đầu tư!','Trần Thị Bích','https://twitter.com/post/422560',160,103,43,'negative',-0.4926,'2026-10-18 03:12:39.559666','2026-11-02 15:41:42.291719');
INSERT INTO "analysis_posts" VALUES(99,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Hoàng Thu Hà','https://twitter.com/post/118944',278,89,70,'positive',0.7423,'2026-10-04 22:03:39.602334','2026-11-02 15:41:42.291719');
INSERT INTO "analysis_posts" VALUES(100,5,'twitter','Cảnh báo: Đất nền Long Thành có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Trịnh Minh Phúc','https://twitter.com/post/623002',128,62,11,'negative',-0.36,'2026-10-17 09:05:39.664406','2026-11-02 15:41:42.291720');
INSERT INTO "analysis_posts" VALUES(101,5,'twitter','Cảnh báo: Đất nền Long Thành có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Trần Thị Bích','https://twitter.com/post/921943',266,35,13,'negative',-0.36,'2026-10-16 01:51:39.726572','2026-11-02 15:41:42.291720');
INSERT INTO "analysis_posts" VALUES(102,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Cao Văn Sơn','https://twitter.com/post/479766',378,77,72,'positive',0.7423,'2026-10-19 16:19:39.792959','2026-11-02 15:41:42.291720');
INSERT INTO "analysis_posts" VALUES(103,5,'twitter','Tiến độ Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!','Hoàng Thu Hà','https://twitter.com/post/241538',481,101,60,'negative',-0.18,'2026-10-29 07:55:39.865500','2026-11-02 15:41:42.291720');
INSERT INTO "analysis_posts" VALUES(104,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Trịnh Minh Phúc','https://twitter.com/post/128443',130,142,59,'positive',0.7423,'2026-10-29 06:41:39.917624','2026-11-02 15:41:42.291721');
INSERT INTO "analysis_posts" VALUES(105,5,'twitter','Đất nền Long Thành #BatDongSan giá tăng mạnh Q4 này, nên xuống tiền sớm!','Đinh Thị Tâm','https://twitter.com/post/794710',271,114,53,'neutral',0.0,'2026-10-31 12:53:39.963582','2026-11-02 15:41:42.291721');
INSERT INTO "analysis_posts" VALUES(106,5,'twitter','Đất nền Long Thành #BatDongSan giá tăng mạnh Q4 này, nên xuống tiền sớm!','Trần Thị Bích','https://twitter.com/post/178749',643,4,69,'neutral',0.0,'2026-10-19 19:00:40.047694','2026-11-02 15:41:42.291721');
INSERT INTO "analysis_posts" VALUES(107,5,'twitter','Tiến độ Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!','Ngô Xuân Nam','https://twitter.com/post/667635',708,13,16,'negative',-0.18,'2026-10-19 13:29:40.082992','2026-11-02 15:41:42.291722');
INSERT INTO "analysis_posts" VALUES(108,5,'twitter','Review Đất nền Long Thành sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Cao Văn Sơn','https://twitter.com/post/605829',552,111,19,'positive',0.18,'2026-10-07 21:52:40.175890','2026-11-02 15:41:42.291722');
INSERT INTO "analysis_posts" VALUES(109,5,'twitter','Cư dân Đất nền Long Thành tập trung phản đối ban quản lý tính phí vô lý #BDS #KhieuNai','Phạm Minh Đức','https://twitter.com/post/282519',472,123,0,'negative',-0.9174,'2026-10-09 01:54:40.217444','2026-11-02 15:41:42.291722');
INSERT INTO "analysis_posts" VALUES(110,5,'twitter','Đất nền Long Thành được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Lý Thị Quỳnh','https://twitter.com/post/956403',388,21,60,'positive',0.7423,'2026-10-17 18:35:40.293672','2026-11-02 15:41:42.291722');
INSERT INTO "analysis_posts" VALUES(111,5,'forum','Kinh nghiệm vay ngân hàng mua căn hộ Đất nền Long Thành - Chia sẻ thực tế.','Ngô Xuân Nam','https://forum.com/post/207085',469,28,76,'neutral',0.0,'2026-10-05 04:03:40.352312','2026-11-02 15:41:42.291723');
INSERT INTO "analysis_posts" VALUES(112,5,'forum','[Thông báo] Ngày bàn giao Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ!','Trần Thị Bích','https://forum.com/post/598817',623,11,10,'negative',-0.18,'2026-10-15 17:26:40.433128','2026-11-02 15:41:42.291723');
INSERT INTO "analysis_posts" VALUES(113,5,'forum','Hỏi anh chị về pháp lý Đất nền Long Thành - sổ đỏ đã về chưa?','Phạm Minh Đức','https://forum.com/post/467607',785,120,10,'neutral',0.0,'2026-10-22 10:59:40.498547','2026-11-02 15:41:42.291723');
INSERT INTO "analysis_posts" VALUES(114,5,'forum','[Cảnh báo] Đất nền Long Thành tăng phí gửi xe đột ngột không báo trước!','Trịnh Minh Phúc','https://forum.com/post/275178',539,133,23,'negative',-0.36,'2026-10-25 01:23:40.543665','2026-11-02 15:41:42.291724');
INSERT INTO "analysis_posts" VALUES(115,5,'forum','Tư vấn: Có nên đầu tư shophouse Đất nền Long Thành với mức giá hiện tại?','Đặng Quốc Hùng','https://forum.com/post/312767',191,135,36,'neutral',0.0,'2026-10-08 06:06:40.582420','2026-11-02 15:41:42.291724');
INSERT INTO "analysis_posts" VALUES(116,5,'forum','[Cảnh báo] Đất nền Long Thành tăng phí gửi xe đột ngột không báo trước!','Trần Thị Bích','https://forum.com/post/424083',10,35,2,'negative',-0.36,'2026-10-06 14:37:40.645205','2026-11-02 15:41:42.291724');
INSERT INTO "analysis_posts" VALUES(117,5,'forum','[Thông báo] Ngày bàn giao Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ!','Hoàng Thu Hà','https://forum.com/post/348796',258,34,78,'negative',-0.18,'2026-10-24 15:11:40.728175','2026-11-02 15:41:42.291724');
INSERT INTO "analysis_posts" VALUES(118,5,'forum','Kinh nghiệm vay ngân hàng mua căn hộ Đất nền Long Thành - Chia sẻ thực tế.','Ngô Xuân Nam','https://forum.com/post/465628',549,99,1,'neutral',0.0,'2026-11-01 12:34:40.822078','2026-11-02 15:41:42.291725');
INSERT INTO "analysis_posts" VALUES(119,5,'forum','[Review thực tế] Sống tại Đất nền Long Thành 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Hoàng Thu Hà','https://forum.com/post/677327',746,79,65,'neutral',0.0,'2026-10-05 07:32:40.901889','2026-11-02 15:41:42.291725');
INSERT INTO "analysis_posts" VALUES(120,5,'forum','[Cảnh báo] Đất nền Long Thành tăng phí gửi xe đột ngột không báo trước!','Phạm Minh Đức','https://forum.com/post/841189',71,16,77,'negative',-0.36,'2026-10-08 07:03:40.979723','2026-11-02 15:41:42.291725');
INSERT INTO "analysis_posts" VALUES(121,5,'forum','Ai biết thông tin chủ đầu tư Đất nền Long Thành? Muốn check uy tín trước khi xuống tiền.','Đỗ Thị Mai','https://forum.com/post/579248',357,28,53,'positive',0.18,'2026-10-24 17:52:41.042109','2026-11-02 15:41:42.291726');
INSERT INTO "analysis_posts" VALUES(122,5,'forum','[Review thực tế] Sống tại Đất nền Long Thành 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Kiều Thị Uyên','https://forum.com/post/245152',610,26,49,'neutral',0.0,'2026-10-24 10:12:41.101558','2026-11-02 15:41:42.291726');
INSERT INTO "analysis_posts" VALUES(123,5,'forum','Đất nền Long Thành - Tiến độ xây dựng Block C cập nhật tháng này','Trịnh Minh Phúc','https://forum.com/post/643658',136,116,76,'negative',-0.4404,'2026-10-30 21:26:41.178520','2026-11-02 15:41:42.291726');
INSERT INTO "analysis_posts" VALUES(124,5,'forum','Đánh giá công ty quản lý vận hành Đất nền Long Thành - Dịch vụ ngày càng đi xuống.','Trịnh Minh Phúc','https://forum.com/post/188163',698,40,72,'positive',0.3818,'2026-10-08 07:43:41.247653','2026-11-02 15:41:42.291726');
INSERT INTO "analysis_posts" VALUES(125,5,'forum','Đánh giá công ty quản lý vận hành Đất nền Long Thành - Dịch vụ ngày càng đi xuống.','Hoàng Thu Hà','https://forum.com/post/245964',633,113,37,'positive',0.3818,'2026-10-03 17:24:41.317892','2026-11-02 15:41:42.291727');
INSERT INTO "analysis_posts" VALUES(126,5,'forum','Đất nền Long Thành - Tiến độ xây dựng Block C cập nhật tháng này','Ngô Xuân Nam','https://forum.com/post/531269',683,43,30,'negative',-0.4404,'2026-11-02 14:52:41.399699','2026-11-02 15:41:42.291727');
INSERT INTO "analysis_posts" VALUES(127,5,'forum','[Review thực tế] Sống tại Đất nền Long Thành 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Nguyễn Văn An','https://forum.com/post/122080',424,131,68,'neutral',0.0,'2026-10-12 10:05:41.479350','2026-11-02 15:41:42.291727');
INSERT INTO "analysis_posts" VALUES(128,5,'forum','[Thông báo] Ngày bàn giao Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ!','Trần Thị Bích','https://forum.com/post/890010',333,113,16,'negative',-0.18,'2026-10-21 03:43:41.533161','2026-11-02 15:41:42.291728');
INSERT INTO "analysis_posts" VALUES(129,5,'forum','Hỏi anh chị về pháp lý Đất nền Long Thành - sổ đỏ đã về chưa?','Đặng Quốc Hùng','https://forum.com/post/745281',95,67,28,'neutral',0.0,'2026-10-15 06:54:41.610444','2026-11-02 15:41:42.291728');
INSERT INTO "analysis_posts" VALUES(130,5,'forum','[Thông báo] Ngày bàn giao Đất nền Long Thành bị lùi thêm 6 tháng - cư dân phẫn nộ!','Đặng Quốc Hùng','https://forum.com/post/428394',679,59,3,'negative',-0.18,'2026-10-24 14:13:41.667713','2026-11-02 15:41:42.291728');
INSERT INTO "analysis_posts" VALUES(131,6,'twitter','Cảnh báo: vinhome có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Phạm Minh Đức','https://twitter.com/post/425822',542,55,17,'negative',-0.36,'2026-11-03 05:46:06.456347','2026-11-25 06:54:10.671535');
INSERT INTO "analysis_posts" VALUES(132,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Đinh Thị Tâm','https://twitter.com/post/318563',120,98,20,'positive',0.18,'2026-11-14 06:59:06.519964','2026-11-25 06:54:10.671540');
INSERT INTO "analysis_posts" VALUES(133,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Đỗ Thị Mai','https://twitter.com/post/929432',7,79,78,'positive',0.18,'2026-11-03 18:25:06.584106','2026-11-25 06:54:10.671541');
INSERT INTO "analysis_posts" VALUES(134,6,'twitter','Cảnh báo: vinhome có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Bùi Thị Lan','https://twitter.com/post/247833',508,126,39,'negative',-0.36,'2026-11-14 03:11:06.647652','2026-11-25 06:54:10.671542');
INSERT INTO "analysis_posts" VALUES(135,6,'twitter','Tiến độ vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!','Trịnh Minh Phúc','https://twitter.com/post/672844',536,30,44,'negative',-0.18,'2026-11-12 22:10:06.696417','2026-11-25 06:54:10.671543');
INSERT INTO "analysis_posts" VALUES(136,6,'twitter','Cư dân vinhome tập trung phản đối ban quản lý tính phí vô lý #BDS #KhieuNai','Ngô Xuân Nam','https://twitter.com/post/105716',691,17,61,'negative',-0.9174,'2026-11-24 03:07:06.743883','2026-11-25 06:54:10.671543');
INSERT INTO "analysis_posts" VALUES(137,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Lý Thị Quỳnh','https://twitter.com/post/608921',768,140,79,'positive',0.18,'2026-11-17 23:37:06.813664','2026-11-25 06:54:10.671544');
INSERT INTO "analysis_posts" VALUES(138,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Đặng Quốc Hùng','https://twitter.com/post/405659',524,19,23,'positive',0.18,'2026-11-17 08:52:06.871805','2026-11-25 06:54:10.671544');
INSERT INTO "analysis_posts" VALUES(139,6,'twitter','vinhome #BatDongSan giá tăng mạnh Q4 này, nên xuống tiền sớm!','Bùi Thị Lan','https://twitter.com/post/582310',658,96,20,'neutral',0.0,'2026-11-18 17:08:06.944783','2026-11-25 06:54:10.671545');
INSERT INTO "analysis_posts" VALUES(140,6,'twitter','vinhome sắp ra mắt app quản lý cư dân thông minh. #SmartHome #PropTech','Đỗ Thị Mai','https://twitter.com/post/799189',47,73,69,'positive',0.18,'2026-11-04 07:39:07.003006','2026-11-25 06:54:10.671546');
INSERT INTO "analysis_posts" VALUES(141,6,'twitter','Tiến độ vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ yêu cầu bồi thường!','Trịnh Minh Phúc','https://twitter.com/post/504231',277,47,16,'negative',-0.18,'2026-10-31 13:19:07.036431','2026-11-25 06:54:10.671546');
INSERT INTO "analysis_posts" VALUES(142,6,'twitter','Cảnh báo: vinhome có nguy cơ quy hoạch mới ảnh hưởng trực tiếp. Cẩn thận trước khi mua!','Phan Minh Tuấn','https://twitter.com/post/357256',441,143,67,'negative',-0.36,'2026-11-10 09:25:07.103054','2026-11-25 06:54:10.671547');
INSERT INTO "analysis_posts" VALUES(143,6,'twitter','vinhome được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Hoàng Thu Hà','https://twitter.com/post/399414',490,119,68,'positive',0.7423,'2026-11-03 12:43:07.170437','2026-11-25 06:54:10.671547');
INSERT INTO "analysis_posts" VALUES(144,6,'twitter','Cư dân vinhome tập trung phản đối ban quản lý tính phí vô lý #BDS #KhieuNai','Ngô Xuân Nam','https://twitter.com/post/503839',551,87,28,'negative',-0.9174,'2026-11-21 08:16:07.244702','2026-11-25 06:54:10.671548');
INSERT INTO "analysis_posts" VALUES(145,6,'twitter','vinhome sắp ra mắt app quản lý cư dân thông minh. #SmartHome #PropTech','Vũ Minh Long','https://twitter.com/post/497065',145,147,65,'positive',0.18,'2026-11-02 21:37:07.309714','2026-11-25 06:54:10.671548');
INSERT INTO "analysis_posts" VALUES(146,6,'twitter','vinhome được vinh danh Top 10 dự án xanh 2024 #SustainableLiving','Phạm Minh Đức','https://twitter.com/post/677084',290,117,43,'positive',0.7423,'2026-11-14 09:21:07.361011','2026-11-25 06:54:10.671549');
INSERT INTO "analysis_posts" VALUES(147,6,'twitter','vinhome mở bán block mới với ưu đãi lãi suất 0% 18 tháng. Cơ hội đầu tư!','Đỗ Thị Mai','https://twitter.com/post/745465',760,69,72,'negative',-0.4926,'2026-11-20 16:12:07.444697','2026-11-25 06:54:10.671549');
INSERT INTO "analysis_posts" VALUES(148,6,'twitter','vinhome #BatDongSan giá tăng mạnh Q4 này, nên xuống tiền sớm!','Phan Minh Tuấn','https://twitter.com/post/940003',165,21,47,'neutral',0.0,'2026-11-01 10:16:07.529003','2026-11-25 06:54:10.671550');
INSERT INTO "analysis_posts" VALUES(149,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Vũ Minh Long','https://twitter.com/post/671432',750,31,49,'positive',0.18,'2026-11-12 15:38:07.593378','2026-11-25 06:54:10.671550');
INSERT INTO "analysis_posts" VALUES(150,6,'twitter','Review vinhome sau 1 năm ở: Tiện ích ổn, an ninh tốt, nhưng phí dịch vụ cao.','Ngô Xuân Nam','https://twitter.com/post/992155',529,14,68,'positive',0.18,'2026-11-19 00:19:07.677952','2026-11-25 06:54:10.671550');
INSERT INTO "analysis_posts" VALUES(151,6,'forum','[Thông báo] Ngày bàn giao vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ!','Đặng Quốc Hùng','https://forum.com/post/544765',536,126,35,'negative',-0.18,'2026-11-09 06:33:07.719681','2026-11-25 06:54:10.671551');
INSERT INTO "analysis_posts" VALUES(152,6,'forum','[Cảnh báo] vinhome tăng phí gửi xe đột ngột không báo trước!','Phạm Minh Đức','https://forum.com/post/282466',561,127,12,'negative',-0.36,'2026-11-06 23:08:07.778462','2026-11-25 06:54:10.671552');
INSERT INTO "analysis_posts" VALUES(153,6,'forum','vinhome - Tiến độ xây dựng Block C cập nhật tháng này','Bùi Thị Lan','https://forum.com/post/472560',540,114,19,'negative',-0.4404,'2026-11-14 23:20:07.828439','2026-11-25 06:54:10.671553');
INSERT INTO "analysis_posts" VALUES(154,6,'forum','Đánh giá công ty quản lý vận hành vinhome - Dịch vụ ngày càng đi xuống.','Đinh Thị Tâm','https://forum.com/post/886139',712,57,54,'positive',0.3818,'2026-11-21 15:04:07.895103','2026-11-25 06:54:10.671553');
INSERT INTO "analysis_posts" VALUES(155,6,'forum','Ai biết thông tin chủ đầu tư vinhome? Muốn check uy tín trước khi xuống tiền.','Phạm Minh Đức','https://forum.com/post/117621',479,2,50,'positive',0.18,'2026-11-02 16:24:07.961886','2026-11-25 06:54:10.671554');
INSERT INTO "analysis_posts" VALUES(156,6,'forum','Tư vấn: Có nên đầu tư shophouse vinhome với mức giá hiện tại?','Kiều Thị Uyên','https://forum.com/post/185595',205,110,25,'neutral',0.0,'2026-11-03 13:54:08.036918','2026-11-25 06:54:10.671554');
INSERT INTO "analysis_posts" VALUES(157,6,'forum','Tư vấn: Có nên đầu tư shophouse vinhome với mức giá hiện tại?','Cao Văn Sơn','https://forum.com/post/514285',200,131,71,'neutral',0.0,'2026-11-15 10:29:08.078672','2026-11-25 06:54:10.671555');
INSERT INTO "analysis_posts" VALUES(158,6,'forum','vinhome - Tiến độ xây dựng Block C cập nhật tháng này','Ngô Xuân Nam','https://forum.com/post/228423',76,46,59,'negative',-0.4404,'2026-11-10 07:07:08.145212','2026-11-25 06:54:10.671555');
INSERT INTO "analysis_posts" VALUES(159,6,'forum','Đánh giá công ty quản lý vận hành vinhome - Dịch vụ ngày càng đi xuống.','Cao Văn Sơn','https://forum.com/post/281826',521,148,6,'positive',0.3818,'2026-11-08 22:52:08.195382','2026-11-25 06:54:10.671556');
INSERT INTO "analysis_posts" VALUES(160,6,'forum','Hỏi anh chị về pháp lý vinhome - sổ đỏ đã về chưa?','Hoàng Thu Hà','https://forum.com/post/270053',195,140,15,'neutral',0.0,'2026-11-17 15:48:08.261639','2026-11-25 06:54:10.671556');
INSERT INTO "analysis_posts" VALUES(161,6,'forum','[Review thực tế] Sống tại vinhome 6 tháng - Ưu nhược điểm chi tiết từ A-Z','Vũ Minh Long','https://forum.com/post/956959',99,121,31,'neutral',0.0,'2026-10-28 03:39:08.352500','2026-11-25 06:54:10.671557');
INSERT INTO "analysis_posts" VALUES(162,6,'forum','Ai biết thông tin chủ đầu tư vinhome? Muốn check uy tín trước khi xuống tiền.','Cao Văn Sơn','https://forum.com/post/148779',64,114,14,'positive',0.18,'2026-11-14 04:30:08.408076','2026-11-25 06:54:10.671557');
INSERT INTO "analysis_posts" VALUES(163,6,'forum','Kinh nghiệm vay ngân hàng mua căn hộ vinhome - Chia sẻ thực tế.','Đinh Thị Tâm','https://forum.com/post/890907',710,18,41,'neutral',0.0,'2026-11-10 13:17:08.494682','2026-11-25 06:54:10.671558');
INSERT INTO "analysis_posts" VALUES(164,6,'forum','[Cảnh báo] vinhome tăng phí gửi xe đột ngột không báo trước!','Hoàng Thu Hà','https://forum.com/post/591240',284,81,55,'negative',-0.36,'2026-11-05 22:45:08.571845','2026-11-25 06:54:10.671558');
INSERT INTO "analysis_posts" VALUES(165,6,'forum','Kinh nghiệm vay ngân hàng mua căn hộ vinhome - Chia sẻ thực tế.','Cao Văn Sơn','https://forum.com/post/501937',393,51,45,'neutral',0.0,'2026-11-24 14:29:08.629584','2026-11-25 06:54:10.671558');
INSERT INTO "analysis_posts" VALUES(166,6,'forum','Đánh giá công ty quản lý vận hành vinhome - Dịch vụ ngày càng đi xuống.','Trần Thị Bích','https://forum.com/post/542547',54,106,2,'positive',0.3818,'2026-10-31 06:32:08.688504','2026-11-25 06:54:10.671559');
INSERT INTO "analysis_posts" VALUES(167,6,'forum','[Thông báo] Ngày bàn giao vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ!','Đỗ Thị Mai','https://forum.com/post/365869',578,5,0,'negative',-0.18,'2026-11-07 07:12:08.745197','2026-11-25 06:54:10.671559');
INSERT INTO "analysis_posts" VALUES(168,6,'forum','[Thông báo] Ngày bàn giao vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ!','Nguyễn Văn An','https://forum.com/post/662664',618,98,65,'negative',-0.18,'2026-11-24 16:21:08.820460','2026-11-25 06:54:10.671560');
INSERT INTO "analysis_posts" VALUES(169,6,'forum','vinhome có vị trí đẹp, gần trường học và bệnh viện. Rất phù hợp cho gia đình trẻ.','Cao Văn Sơn','https://forum.com/post/986428',272,150,12,'positive',0.18,'2026-10-27 18:10:08.879873','2026-11-25 06:54:10.671561');
INSERT INTO "analysis_posts" VALUES(170,6,'forum','[Thông báo] Ngày bàn giao vinhome bị lùi thêm 6 tháng - cư dân phẫn nộ!','Phan Minh Tuấn','https://forum.com/post/359800',504,25,70,'negative',-0.18,'2026-11-01 12:29:08.912274','2026-11-25 06:54:10.671561');
INSERT INTO "analysis_posts" VALUES(171,6,'facebook','Mua căn hộ vinhome được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Đỗ Thị Mai','https://facebook.com/post/120435',405,136,19,'negative',-0.18,'2026-11-23 06:52:08.962150','2026-11-25 06:54:10.671562');
INSERT INTO "analysis_posts" VALUES(172,6,'facebook','vinhome có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Phan Minh Tuấn','https://facebook.com/post/136101',130,147,53,'neutral',0.0,'2026-10-28 15:38:09.045417','2026-11-25 06:54:10.671562');
INSERT INTO "analysis_posts" VALUES(173,6,'facebook','vinhome có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Hoàng Thu Hà','https://facebook.com/post/874197',64,63,1,'neutral',0.0,'2026-10-29 14:09:09.128721','2026-11-25 06:54:10.671563');
INSERT INTO "analysis_posts" VALUES(174,6,'facebook','vinhome nhận giải thưởng Dự Án Xanh 2024! Môi trường sống lý tưởng cho gia đình.','Kiều Thị Uyên','https://facebook.com/post/845066',23,111,35,'positive',0.36,'2026-11-12 06:13:09.187072','2026-11-25 06:54:10.671563');
INSERT INTO "analysis_posts" VALUES(175,6,'facebook','Mua căn hộ vinhome được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Đỗ Thị Mai','https://facebook.com/post/635359',388,92,73,'negative',-0.18,'2026-10-27 08:53:09.228760','2026-11-25 06:54:10.671564');
INSERT INTO "analysis_posts" VALUES(176,6,'facebook','vinhome bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Lê Hoàng Cường','https://facebook.com/post/956132',54,28,75,'negative',-0.36,'2026-11-23 00:59:09.270002','2026-11-25 06:54:10.671564');
INSERT INTO "analysis_posts" VALUES(177,6,'facebook','Vừa ký hợp đồng mua đất vinhome! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Đặng Quốc Hùng','https://facebook.com/post/824508',676,97,76,'positive',0.36,'2026-11-17 03:00:09.328805','2026-11-25 06:54:10.671564');
INSERT INTO "analysis_posts" VALUES(178,6,'facebook','Mua căn hộ vinhome được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Ngô Xuân Nam','https://facebook.com/post/229538',344,40,31,'negative',-0.18,'2026-11-02 10:03:09.389097','2026-11-25 06:54:10.671565');
INSERT INTO "analysis_posts" VALUES(179,6,'facebook','Vừa ký hợp đồng mua đất vinhome! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Trần Thị Bích','https://facebook.com/post/646742',177,9,25,'positive',0.36,'2026-11-02 11:05:09.453123','2026-11-25 06:54:10.671565');
INSERT INTO "analysis_posts" VALUES(180,6,'facebook','Vừa ký hợp đồng mua đất vinhome! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Đặng Quốc Hùng','https://facebook.com/post/678001',731,80,8,'positive',0.36,'2026-10-30 02:10:09.512909','2026-11-25 06:54:10.671566');
INSERT INTO "analysis_posts" VALUES(181,6,'facebook','vinhome đang xây thêm tiện ích cộng đồng. Khu dân cư ngày càng văn minh.','Lê Hoàng Cường','https://facebook.com/post/143998',726,67,49,'neutral',0.0,'2026-11-04 00:05:09.587810','2026-11-25 06:54:10.671566');
INSERT INTO "analysis_posts" VALUES(182,6,'facebook','vinhome có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Hoàng Thu Hà','https://facebook.com/post/590644',558,41,33,'neutral',0.0,'2026-11-18 20:22:09.629749','2026-11-25 06:54:10.671567');
INSERT INTO "analysis_posts" VALUES(183,6,'facebook','Vừa ký hợp đồng mua đất vinhome! Mừng quá! Chủ đầu tư uy tín, pháp lý rõ ràng.','Cao Văn Sơn','https://facebook.com/post/935085',50,2,79,'positive',0.36,'2026-11-05 07:58:09.663047','2026-11-25 06:54:10.671567');
INSERT INTO "analysis_posts" VALUES(184,6,'facebook','Dự án vinhome thực sự ấn tượng! Vị trí đắc địa, tiện ích hoàn hảo. Rất đáng đầu tư dài hạn.','Ngô Xuân Nam','https://facebook.com/post/899965',37,86,30,'positive',0.54,'2026-11-03 11:45:09.714125','2026-11-25 06:54:10.671568');
INSERT INTO "analysis_posts" VALUES(185,6,'facebook','Môi giới vinhome gọi điện quá nhiều, làm phiền lắm! Cần chuyên nghiệp hơn.','Lý Thị Quỳnh','https://facebook.com/post/495485',654,95,74,'neutral',0.0,'2026-10-27 06:46:09.761296','2026-11-25 06:54:10.671568');
INSERT INTO "analysis_posts" VALUES(186,6,'facebook','Mua căn hộ vinhome được 2 năm mà chủ đầu tư vẫn chưa bàn giao! Quá thất vọng với tiến độ.','Ngô Xuân Nam','https://facebook.com/post/938970',798,130,33,'negative',-0.18,'2026-11-08 23:40:09.819706','2026-11-25 06:54:10.671568');
INSERT INTO "analysis_posts" VALUES(187,6,'facebook','vinhome bị phản ánh về chất lượng xây dựng kém. Nhiều căn hộ thấm dột sau bàn giao.','Phan Minh Tuấn','https://facebook.com/post/950547',654,72,60,'negative',-0.36,'2026-10-27 16:41:09.861803','2026-11-25 06:54:10.671569');
INSERT INTO "analysis_posts" VALUES(188,6,'facebook','vinhome có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Vũ Minh Long','https://facebook.com/post/543875',25,148,18,'neutral',0.0,'2026-10-27 02:40:09.928598','2026-11-25 06:54:10.671569');
INSERT INTO "analysis_posts" VALUES(189,6,'facebook','vinhome có tiện ích tốt nhưng hạ tầng xung quanh chưa hoàn thiện. Đường vào còn ngập nước.','Đỗ Thị Mai','https://facebook.com/post/493041',159,51,78,'neutral',0.0,'2026-11-10 15:17:09.994996','2026-11-25 06:54:10.671570');
INSERT INTO "analysis_posts" VALUES(190,6,'facebook','Chính sách thanh toán linh hoạt của vinhome rất tốt. Lãi suất hỗ trợ hợp lý.','Hoàng Thu Hà','https://facebook.com/post/946323',50,129,27,'positive',0.18,'2026-11-02 10:35:10.053844','2026-11-25 06:54:10.671570');
CREATE TABLE departments (
	id INTEGER NOT NULL, 
	name VARCHAR(255) NOT NULL, 
	description VARCHAR(1000), 
	type VARCHAR(15) NOT NULL, 
	color VARCHAR(20) NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE (type)
);
INSERT INTO "departments" VALUES(1,'Phòng Giám Đốc','Giám sát tổng thể hoạt động kinh doanh, nhân sự và báo cáo doanh thu','DIRECTOR','#6366f1',1);
INSERT INTO "departments" VALUES(2,'Phòng Tư Vấn AI BĐS','Cửa ngõ tiếp nhận tin nhắn Zalo 24/7, AI tự động tra cứu giá căn hộ và dự án','CONSULTATION','#ec4899',1);
INSERT INTO "departments" VALUES(3,'Phòng Môi Giới & Sale','Tiếp nhận lead khách hàng tiềm năng, book lịch đi xem nhà mẫu và chốt cọc','SALES','#3b82f6',1);
INSERT INTO "departments" VALUES(4,'Phòng Kế Toán Giao Dịch','Quản lý phiếu thu cọc, hợp đồng mua bán BĐS, hoa hồng môi giới','ACCOUNTING','#10b981',1);
INSERT INTO "departments" VALUES(5,'Phòng Phân Tích Dữ Liệu','Radar theo dõi sắc thái dư luận mạng xã hội và phân tích đối thủ cạnh tranh','MARKET_ANALYSIS','#8b5cf6',1);
CREATE TABLE users (
	id INTEGER NOT NULL, 
	email VARCHAR(255) NOT NULL, 
	full_name VARCHAR(255) NOT NULL, 
	hashed_password VARCHAR(255) NOT NULL, 
	role VARCHAR(10) NOT NULL, 
	company_name VARCHAR(255), 
	is_active BOOLEAN, 
	created_at DATETIME, 
	updated_at DATETIME, password_hint VARCHAR(255) DEFAULT '123456', 
	PRIMARY KEY (id)
);
INSERT INTO "users" VALUES(1,'admin@realestate.ai','Admin System','2cbec6cb24c187f7$71f3f22da38386c80dc7ae80b8ce41dc71e8e743519293e0e042092d1360facf','ADMIN','AI Real Estate',1,'2026-11-01 17:06:10.289824','2026-12-22 10:01:45.847164','123456');
INSERT INTO "users" VALUES(2,'phucloc@realestate.ai','Lê Hoàng Phúc Lộc','1cb6fb375d6e5a35$461e6c01d5751acf888c7815c3d6b787aa900ea541cfc251b074c0a24fe066de','ADMIN','Tập Đoàn BĐS Phúc Lộc',1,'2026-11-01 17:10:11.918250','2026-12-22 10:01:45.842991','123456');
INSERT INTO "users" VALUES(3,'thanhlong12@gmail.com','Nguyễn Thanh Long','817c332414e2e323$165be5da78200d8cad2cc0de68181860070bec8187a56c8b4c053832c195940e','SALE','Ba thành viên',1,'2026-11-02 15:44:28.574065','2026-12-13 12:12:47.863062','123456');
INSERT INTO "users" VALUES(4,'quangminh13@gmail.com','nguyenquangminh','79b6faab31e97a84$9043f630b66283855437ccbeff6148d14e151cdeb994b922e1dfc3edae8159db','SALE','quangminh',1,'2026-11-25 06:52:34.335280','2026-12-13 12:12:36.802863','123456');
CREATE TABLE zalo_auto_replies (
	id INTEGER NOT NULL, 
	keyword VARCHAR(255) NOT NULL, 
	response_text TEXT NOT NULL, 
	related_project VARCHAR(255), 
	target_department VARCHAR(15) NOT NULL, 
	priority INTEGER NOT NULL, 
	trigger_count INTEGER NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	created_at DATETIME NOT NULL, 
	PRIMARY KEY (id)
);
INSERT INTO "zalo_auto_replies" VALUES(1,'giá','🏢 BẢNG GIÁ THAM KHẢO DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):
• Căn Studio (30 - 35m²): Từ 1.4 - 1.8 tỷ
• Căn 1PN+1 (47 - 52m²): Từ 2.1 - 2.6 tỷ
• Căn 2PN (59 - 70m²): Từ 2.8 - 3.7 tỷ
• Căn 3PN (81 - 108m²): Từ 4.2 - 6.5 tỷ
👉 Chính sách ưu đãi tháng này: Tặng gói nội thất lên đến 150 triệu, ngân hàng hỗ trợ vay 70%, ân hạn nợ gốc 24 tháng! Anh/Chị quan tâm phân khu Origami hay Beverly ạ?','Vinhomes Grand Park','CONSULTATION',20,31,1,'2026-11-09 16:35:54.836039');
INSERT INTO "zalo_auto_replies" VALUES(2,'bảng giá','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','Masteri Centre Point','CONSULTATION',25,36,1,'2026-11-09 16:35:54.836042');
INSERT INTO "zalo_auto_replies" VALUES(3,'vị trí','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','The Global City','CONSULTATION',15,23,1,'2026-11-09 16:35:54.836043');
INSERT INTO "zalo_auto_replies" VALUES(4,'pháp lý','📜 THÔNG TIN PHÁP LÝ DỰ ÁN:
1. Đã có quy hoạch 1/500, giấy phép xây dựng đầy đủ được Sở Xây Dựng TP.HCM phê duyệt.
2. Các phân khu bàn giao (Rainbow, Origami) đã có cư dân nhận Sổ Hồng lâu dài.
3. Hợp đồng mua bán ký trực tiếp với Chủ đầu tư, có bảo lãnh tài chính từ ngân hàng Techcombank / Vietcombank.
Anh/Chị có thể yên tâm tuyệt đối về mặt pháp lý sở hữu ạ!','Chung','CONSULTATION',18,18,1,'2026-11-09 16:35:54.836044');
INSERT INTO "zalo_auto_replies" VALUES(5,'sổ đỏ','📄 PHÁP LÝ SỔ ĐỎ ĐẤT NỀN:
Tất cả các lô đất nền công ty đang phân phối tại Long Thành - Đồng Nai đều đã có SỔ ĐỎ RIÊNG TỪNG NỀN, thổ cư 100%, công chứng sang tên ngay trong ngày.
Hạ tầng đường nhựa 12m, điện âm, nước máy đã hoàn thiện sẵn sàng xây dựng!','Đất nền Long Thành / Nhơn Trạch','CONSULTATION',18,18,1,'2026-11-09 16:35:54.836044');
INSERT INTO "zalo_auto_replies" VALUES(6,'tiện ích','🌳 HỆ SINH THÁI TIỆN ÍCH ALL-IN-ONE:
• Đại công viên ánh sáng 36ha quy mô hàng đầu Đông Nam Á
• Trung tâm thương mại Vincom Mega Mall lớn nhất miền Nam
• Hệ thống giáo dục liên cấp Vinschool chuẩn quốc tế
• Bệnh viện đa khoa quốc tế Vinmec
• Xe buýt điện thông minh VinBus kết nối vào trung tâm Q1, Q3 miễn phí cho cư dân.','Vinhomes Grand Park','CONSULTATION',12,18,1,'2026-11-09 16:35:54.836045');
INSERT INTO "zalo_auto_replies" VALUES(7,'xem nhà','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','Chung','SALES',30,43,1,'2026-11-09 16:35:54.836045');
INSERT INTO "zalo_auto_replies" VALUES(8,'nhà mẫu','🏠 Khu nhà mẫu hiện đang mở cửa đón khách tại tầng 3 Vincom Mega Mall Thảo Điền (hoặc trực tiếp tại công trường dự án).
Anh/Chị cho em xin số điện thoại để chuyên viên Sale gửi thẻ khách VIP vào xem nhé!','Chung','SALES',28,25,1,'2026-11-09 16:35:54.836046');
INSERT INTO "zalo_auto_replies" VALUES(9,'đặt cọc','📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi giới được ủy quyền chính thức từ CĐT.
3. Phòng Kế Toán sẽ xuất Phiếu Thu & Biên Nhận Cọc điện tử gửi qua Zalo cho Anh/Chị trong vòng 10 phút.
Anh/Chị gửi em thông tin CMND/CCCD để lên phiếu cọc nhé!','Chung','ACCOUNTING',35,38,1,'2026-11-09 16:35:54.836046');
INSERT INTO "zalo_auto_replies" VALUES(10,'vay','🏦 GÓI HỖ TRỢ VAY NGÂN HÀNG:
• Tỷ lệ vay tối đa: 70% - 80% giá trị căn hộ
• Lãi suất ưu đãi: 0% trong 24 tháng đầu
• Ân hạn không trả nợ gốc suốt 2 năm
• Thời gian vay linh hoạt lên tới 35 năm. Chỉ cần có trước khoảng 600 - 800 triệu là đã có thể ký HĐMB nhận nhà ở ngay!','Chung','SALES',16,20,1,'2026-11-09 16:35:54.836046');
INSERT INTO "zalo_auto_replies" VALUES(11,'xin chào','Dạ PropAnalytics AI xin chào Quý Khách! Em là trợ lý ảo hỗ trợ thông tin Bất Động Sản 24/7.
Anh/Chị đang quan tâm đến dự án nào ạ?
1. Vinhomes Grand Park (Căn hộ & Nhà phố)
2. Masteri Centre Point (Căn hộ cao cấp)
3. The Global City (Khu đô thị biểu tượng)
4. Đất nền Long Thành (Đón sóng sân bay)','Chung','CONSULTATION',5,18,1,'2026-11-09 16:35:54.836047');
CREATE TABLE zalo_conversations (
	id INTEGER NOT NULL, 
	customer_id INTEGER NOT NULL, 
	department_id INTEGER, 
	is_bot_handling BOOLEAN NOT NULL, 
	last_message VARCHAR(2000), 
	last_message_at DATETIME NOT NULL, 
	unread_count INTEGER NOT NULL, 
	status VARCHAR(50) NOT NULL, 
	created_at DATETIME NOT NULL, channel VARCHAR(50) DEFAULT "ZALO", 
	PRIMARY KEY (id), 
	FOREIGN KEY(customer_id) REFERENCES zalo_customers (id), 
	FOREIGN KEY(department_id) REFERENCES departments (id)
);
INSERT INTO "zalo_conversations" VALUES(9,9,2,1,'🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội ','2026-12-13 11:45:56.795166',0,'OPEN','2026-11-25 11:24:22.728593','FACEBOOK');
INSERT INTO "zalo_conversations" VALUES(10,10,2,1,'🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội ','2026-11-27 01:30:48.891008',0,'OPEN','2026-11-25 11:24:22.736097','TIKTOK');
INSERT INTO "zalo_conversations" VALUES(11,11,4,1,'📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi ','2026-11-27 09:15:35.184652',0,'OPEN','2026-11-25 11:24:22.740600','ZALO');
INSERT INTO "zalo_conversations" VALUES(12,12,2,1,'Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nh','2026-11-27 01:24:44.391761',0,'OPEN','2026-11-25 09:19:30.704893','ZALO');
INSERT INTO "zalo_conversations" VALUES(13,13,4,0,'bạn cần mình tư vấn không ạ?','2026-11-27 08:43:25.329844',0,'OPEN','2026-11-27 02:00:20.288258','TELEGRAM');
INSERT INTO "zalo_conversations" VALUES(14,14,2,1,'🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội ','2026-11-27 04:22:20.228823',0,'OPEN','2026-11-27 03:59:53.837066','FACEBOOK');
INSERT INTO "zalo_conversations" VALUES(15,15,2,0,'Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nh','2026-12-13 11:47:19.049781',0,'OPEN','2026-11-27 04:35:18.566852','FACEBOOK');
INSERT INTO "zalo_conversations" VALUES(16,16,2,0,'anh, chị cần em tư vấn gì không ạ?','2026-11-30 12:51:00.176493',0,'OPEN','2026-11-30 12:50:01.987580','FACEBOOK');
CREATE TABLE zalo_customers (
	id INTEGER NOT NULL, 
	zalo_id VARCHAR(255) NOT NULL, 
	display_name VARCHAR(255) NOT NULL, 
	phone VARCHAR(20), 
	email VARCHAR(255), 
	interested_project VARCHAR(255), 
	budget VARCHAR(100), 
	status VARCHAR(19) NOT NULL, 
	department_id INTEGER, 
	notes TEXT, 
	total_deals INTEGER NOT NULL, 
	total_value FLOAT NOT NULL, 
	created_at DATETIME NOT NULL, 
	updated_at DATETIME, channel VARCHAR(50) DEFAULT "ZALO", avatar_url VARCHAR(500), 
	PRIMARY KEY (id), 
	FOREIGN KEY(department_id) REFERENCES departments (id)
);
INSERT INTO "zalo_customers" VALUES(9,'fb_lehoanphucloc_real','Lê Hoàng Phúc Lộc','0346611687',NULL,'Vinhomes Grand Park, Masteri Centre Point, The Global City','3-5 tỷ','CONSULTING',2,'Tài khoản thật từ FACEBOOK — facebook.com/lehoanphucloc',0,0.0,'2026-11-25 11:24:22.726370','2026-11-25 06:50:15.281302','FACEBOOK','http://localhost:8000/static/avatars/facebook_lhpl.jpg');
INSERT INTO "zalo_customers" VALUES(10,'tiktok_iplok180_real','iplok180','0346611687',NULL,'Vinhomes Grand Park, Masteri Centre Point, The Global City','3-5 tỷ','CONSULTING',2,'Tài khoản thật từ TIKTOK — tiktok.com/@iplokhihi',0,0.0,'2026-11-25 11:24:22.735177','2026-11-25 06:53:04.676818','TIKTOK','http://localhost:8000/static/avatars/tiktok_iplok180.jpg');
INSERT INTO "zalo_customers" VALUES(11,'zalo_lehoanphucloc_real','Lê Hoàng Phúc Lộc','0346611687',NULL,'Vinhomes Grand Park, Masteri Centre Point, The Global City','3-5 tỷ','CONSULTING',4,'Tài khoản thật từ ZALO — zalo.me/0346611687',0,0.0,'2026-11-25 11:24:22.739865','2026-11-27 09:15:34.191846','ZALO','http://localhost:8000/static/avatars/zalo_lhpl.jpg');
INSERT INTO "zalo_customers" VALUES(12,'6816356753957974269','Khách Hàng Zalo','0346611687',NULL,'Vinhomes Grand Park',NULL,'NEW_LEAD',2,NULL,0,0.0,'2026-11-25 09:19:30.704893','2026-11-25 09:19:30.708115','ZALO','http://localhost:8000/static/avatars/zalo_lhpl.jpg');
INSERT INTO "zalo_customers" VALUES(13,'tg_6831895457','Phúc Lộc Lê Hoàng','0346611687',NULL,'Vinhomes Grand Park',NULL,'CONSULTING',4,NULL,0,0.0,'2026-11-27 02:00:20.288258','2026-11-27 07:00:53.153382','TELEGRAM','https://cdn-icons-png.flaticon.com/512/2111/2111646.png');
INSERT INTO "zalo_customers" VALUES(14,'fb_99887766','Le Hoang Phuc Loc','0346611687',NULL,'The Global City',NULL,'NEW_LEAD',2,NULL,0,0.0,'2026-11-27 03:59:53.837066','2026-11-27 03:59:53.852288','FACEBOOK','https://cdn-icons-png.flaticon.com/512/5968/5968764.png');
INSERT INTO "zalo_customers" VALUES(15,'fb_28867241876286302','Khách Facebook 6302','0346611687',NULL,'Vinhomes Grand Park',NULL,'NEW_LEAD',2,NULL,0,0.0,'2026-11-27 04:35:18.566852','2026-11-27 09:15:59.085808','FACEBOOK','https://cdn-icons-png.flaticon.com/512/5968/5968764.png');
INSERT INTO "zalo_customers" VALUES(16,'fb_27177667611930216','Võ Quang Thiện','PSID: 27177667611930216',NULL,'Vinhomes Grand Park',NULL,'NEW_LEAD',2,NULL,0,0.0,'2026-11-30 12:50:01.991237','2026-11-30 12:50:01.991240','FACEBOOK','https://cdn-icons-png.flaticon.com/512/5968/5968764.png');
CREATE TABLE zalo_messages (
	id INTEGER NOT NULL, 
	conversation_id INTEGER NOT NULL, 
	sender_type VARCHAR(20) NOT NULL, 
	sender_name VARCHAR(255), 
	content TEXT NOT NULL, 
	created_at DATETIME NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(conversation_id) REFERENCES zalo_conversations (id)
);
INSERT INTO "zalo_messages" VALUES(101,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào anh/chị! Em thấy dự án Vinhomes Grand Park có căn 2PN không ạ?','2026-11-25 11:54:22.729642');
INSERT INTO "zalo_messages" VALUES(102,9,'BOT','PropAnalytics AI','Chào bạn Lê Hoàng Phúc Lộc! 🏠 PropAnalytics AI xin chào!

Vinhomes Grand Park có nhiều lựa chọn căn 2PN:
• 2PN (68-77m²): 3.2 - 4.5 tỷ
• Nội thất cơ bản từ Vinhomes
• View sông & công viên

Anh/chị muốn xem căn hàng mẫu không ạ?','2026-11-25 11:56:22.729642');
INSERT INTO "zalo_messages" VALUES(103,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Em muốn hỏi về giá căn hộ 2 phòng ngủ tại dự án này ạ','2026-11-25 12:04:22.729642');
INSERT INTO "zalo_messages" VALUES(104,9,'BOT','PropAnalytics AI','PropAnalytics AI đã gửi bảng giá chi tiết qua email rồi ạ! 📊

Tóm tắt nhanh Vinhomes Grand Park:
• 1PN: 2.1 - 2.8 tỷ
• 2PN: 3.2 - 4.5 tỷ
• 3PN: 5.2 - 7.8 tỷ

👉 Nhấn ''Đặt lịch tham quan'' để xem thực tế nhé!','2026-11-25 12:06:22.729642');
INSERT INTO "zalo_messages" VALUES(105,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Anh/chị có thể gửi bảng giá chi tiết cho em được không?','2026-11-25 12:14:22.729642');
INSERT INTO "zalo_messages" VALUES(106,10,'CUSTOMER','iplok180','Hey! Mình xem video TikTok về dự án này, muốn tìm hiểu thêm','2026-11-25 11:54:22.736449');
INSERT INTO "zalo_messages" VALUES(107,10,'BOT','PropAnalytics AI','Chào bạn iplok180! 🎵 Cảm ơn bạn đã quan tâm qua TikTok!

Masteri Centre Point - Vị trí ĐẮCĐỊA:
📍 Mặt tiền Xa lộ Hà Nội, Thủ Đức
🏙️ View toàn cảnh TP.HCM
🛍️ Liền kề Vincom Mega Mall

Dự án đang mở bán giai đoạn 2!','2026-11-25 11:56:22.736449');
INSERT INTO "zalo_messages" VALUES(108,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí đẹp không bạn ơi?','2026-11-25 12:04:22.736449');
INSERT INTO "zalo_messages" VALUES(109,10,'BOT','PropAnalytics AI','Tiến độ thanh toán Masteri Centre Point linh hoạt bạn ơi! 💰

• 10% ký HĐMB
• 70% trong 36 tháng (không lãi)
• 20% nhận bàn giao

Hoặc vay ngân hàng lên đến 70% giá trị căn hộ! 🏦','2026-11-25 12:06:22.736449');
INSERT INTO "zalo_messages" VALUES(110,10,'CUSTOMER','iplok180','Cho mình hỏi tiến độ thanh toán như thế nào?','2026-11-25 12:14:22.736449');
INSERT INTO "zalo_messages" VALUES(111,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào bạn, mình muốn tìm mua căn hộ ở The Global City','2026-11-25 11:54:22.740995');
INSERT INTO "zalo_messages" VALUES(112,11,'BOT','PropAnalytics AI','Xin chào Lê Hoàng Phúc Lộc! 🏠

The Global City - Khu đô thị cao cấp:
📍 Quận 9, TP.HCM
💎 Thiết kế Singapore
🌳 40% diện tích cây xanh

Tầm giá 3-4 tỷ có căn 2PN rất phù hợp! Cho mình gửi thông tin chi tiết nhé.','2026-11-25 11:56:22.740995');
INSERT INTO "zalo_messages" VALUES(113,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Giá khoảng 3-4 tỷ có căn nào phù hợp không?','2026-11-25 12:04:22.740995');
INSERT INTO "zalo_messages" VALUES(114,11,'BOT','PropAnalytics AI','Mặt bằng căn 2PN The Global City:

📐 Diện tích: 65-72m²
🛏️ 2 phòng ngủ + 2 WC
🏗️ Ban công rộng 8m²

Giá: 3.2 - 3.8 tỷ (đã VAT)

👉 Bạn muốn đặt lịch xem nhà mẫu không ạ?','2026-11-25 12:06:22.740995');
INSERT INTO "zalo_messages" VALUES(115,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Cho mình xem mặt bằng căn 2PN với nhé','2026-11-25 12:14:22.740995');
INSERT INTO "zalo_messages" VALUES(126,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-25 06:31:43.277719');
INSERT INTO "zalo_messages" VALUES(127,11,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-25 06:31:44.277719');
INSERT INTO "zalo_messages" VALUES(134,10,'CUSTOMER','iplok180','Anh muốn đăng ký đi xem nhà mẫu Vinhomes cuối tuần này','2026-11-25 06:32:22.010061');
INSERT INTO "zalo_messages" VALUES(135,10,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-25 06:32:23.010061');
INSERT INTO "zalo_messages" VALUES(136,10,'CUSTOMER','iplok180','Anh muốn đăng ký đi xem nhà mẫu Vinhomes cuối tuần này','2026-11-25 06:32:39.318567');
INSERT INTO "zalo_messages" VALUES(137,10,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-25 06:32:40.318567');
INSERT INTO "zalo_messages" VALUES(138,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Anh muốn đăng ký đi xem nhà mẫu Vinhomes cuối tuần này','2026-11-25 06:32:56.547899');
INSERT INTO "zalo_messages" VALUES(139,9,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-25 06:32:57.547899');
INSERT INTO "zalo_messages" VALUES(140,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?','2026-11-25 06:50:13.728669');
INSERT INTO "zalo_messages" VALUES(141,10,'BOT','AI PropAnalytics Bot','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','2026-11-25 06:50:14.728669');
INSERT INTO "zalo_messages" VALUES(142,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Em ơi anh thấy bài quảng cáo trên Facebook dự án Vinhomes Grand Park, gửi bảng giá 2PN cho anh nhé!','2026-11-25 06:50:15.277661');
INSERT INTO "zalo_messages" VALUES(143,9,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-25 06:50:16.277661');
INSERT INTO "zalo_messages" VALUES(144,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?','2026-11-25 06:50:16.400833');
INSERT INTO "zalo_messages" VALUES(145,10,'BOT','AI PropAnalytics Bot','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','2026-11-25 06:50:17.400833');
INSERT INTO "zalo_messages" VALUES(146,10,'CUSTOMER','iplok180','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-25 06:50:18.864733');
INSERT INTO "zalo_messages" VALUES(147,10,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-25 06:50:19.864733');
INSERT INTO "zalo_messages" VALUES(148,10,'CUSTOMER','iplok180','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-25 06:53:04.673952');
INSERT INTO "zalo_messages" VALUES(149,10,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-25 06:53:05.673952');
INSERT INTO "zalo_messages" VALUES(150,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Cho minh hoi bang gia can ho 2PN Vinhomes','2026-11-25 08:35:47.424126');
INSERT INTO "zalo_messages" VALUES(151,11,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park, Masteri Centre Point, The Global City! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-25 08:35:48.424126');
INSERT INTO "zalo_messages" VALUES(152,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào em, bảng giá căn hộ Vinhomes Grand Park bao nhiêu? Anh muốn đặt lịch xem nhà mẫu.','2026-11-25 08:36:44.667792');
INSERT INTO "zalo_messages" VALUES(153,11,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-25 08:36:45.667792');
INSERT INTO "zalo_messages" VALUES(154,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào em, bảng giá căn hộ Vinhomes Grand Park bao nhiêu? Anh muốn đặt lịch xem nhà mẫu.','2026-11-25 09:14:10.870054');
INSERT INTO "zalo_messages" VALUES(155,11,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-25 09:14:11.870054');
INSERT INTO "zalo_messages" VALUES(156,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?','2026-11-25 09:14:15.827208');
INSERT INTO "zalo_messages" VALUES(157,10,'BOT','AI PropAnalytics Bot','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','2026-11-25 09:14:16.827208');
INSERT INTO "zalo_messages" VALUES(158,10,'CUSTOMER','iplok180','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-25 09:14:19.214806');
INSERT INTO "zalo_messages" VALUES(159,10,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-25 09:14:20.214806');
INSERT INTO "zalo_messages" VALUES(160,12,'CUSTOMER','Khách Hàng Zalo','This is testing message','2026-11-25 09:19:30.704893');
INSERT INTO "zalo_messages" VALUES(161,12,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-25 09:19:31.704893');
INSERT INTO "zalo_messages" VALUES(162,12,'CUSTOMER','Khách Hàng Zalo','This is testing message','2026-11-27 01:24:43.391761');
INSERT INTO "zalo_messages" VALUES(163,12,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-27 01:24:44.391761');
INSERT INTO "zalo_messages" VALUES(164,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?','2026-11-27 01:30:33.002766');
INSERT INTO "zalo_messages" VALUES(165,10,'BOT','AI PropAnalytics Bot','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','2026-11-27 01:30:34.002766');
INSERT INTO "zalo_messages" VALUES(166,10,'CUSTOMER','iplok180','Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?','2026-11-27 01:30:36.424918');
INSERT INTO "zalo_messages" VALUES(167,10,'BOT','AI PropAnalytics Bot','📍 VỊ TRÍ CHIẾN LƯỢC:
• Vinhomes Grand Park: Tọa lạc mặt tiền Nguyễn Xiển - Phước Thiện, P. Long Thạnh Mỹ, TP. Thủ Đức. Đường Vành Đai 3 đi xuyên tâm dự án.
• The Global City: Mặt tiền Đỗ Xuân Hợp, P. An Phú, TP. Thủ Đức (liền kề nút giao cao tốc Long Thành - Dầu Giây).
Anh/Chị cần em gửi định vị Google Maps kèm hướng dẫn tuyến đường di chuyển thuận tiện nhất không ạ?','2026-11-27 01:30:37.424918');
INSERT INTO "zalo_messages" VALUES(168,10,'CUSTOMER','iplok180','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-27 01:30:47.891008');
INSERT INTO "zalo_messages" VALUES(169,10,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-27 01:30:48.891008');
INSERT INTO "zalo_messages" VALUES(170,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào em, bảng giá căn hộ Vinhomes Grand Park bao nhiêu? Anh muốn đặt lịch xem nhà mẫu.','2026-11-27 01:37:56.571239');
INSERT INTO "zalo_messages" VALUES(171,11,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-27 01:37:57.571239');
INSERT INTO "zalo_messages" VALUES(172,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào em, bảng giá căn hộ Vinhomes Grand Park bao nhiêu? Anh muốn đặt lịch xem nhà mẫu.','2026-11-27 01:38:16.379741');
INSERT INTO "zalo_messages" VALUES(173,11,'BOT','AI PropAnalytics Bot','🚗 ĐĂNG KÝ THAM QUAN NHÀ MẪU:
Dạ tuyệt vời ạ! Công ty có xe đưa đón tận nơi miễn phí cho khách hàng tham quan sa bàn và căn hộ thực tế (các ngày trong tuần từ 8h00 - 18h00).
👉 Anh/Chị vui lòng để lại: [Họ Tên] + [Số Điện Thoại] + [Ngày Muốn Đi Xem], Chuyên viên phòng Môi Giới sẽ liên hệ xác nhận lịch hẹn và bố trí xe đón ngay ạ!','2026-11-27 01:38:17.379741');
INSERT INTO "zalo_messages" VALUES(174,13,'CUSTOMER','Phúc Lộc Lê Hoàng','[Bắt đầu hội thoại qua Telegram /start]','2026-11-27 02:00:20.288258');
INSERT INTO "zalo_messages" VALUES(175,13,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-27 02:00:21.288258');
INSERT INTO "zalo_messages" VALUES(176,13,'CUSTOMER','Phúc Lộc Lê Hoàng','"Chào em, anh Lộc muốn hỏi bảng giá căn 2 phòng ngủ Vinhomes Grand Park bao nhiêu em?"','2026-11-27 02:00:54.792718');
INSERT INTO "zalo_messages" VALUES(177,13,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-27 02:00:55.792718');
INSERT INTO "zalo_messages" VALUES(178,13,'STAFF','Lê Hoàng Phúc Lộc','"Dạ em Lộc chuyên viên tư vấn đây ạ, em gửi anh layout chi tiết nhé!"','2026-11-27 02:01:50.877052');
INSERT INTO "zalo_messages" VALUES(179,14,'CUSTOMER','Le Hoang Phuc Loc','Cho anh hoi tien do The Global City thang nay','2026-11-27 03:59:53.837066');
INSERT INTO "zalo_messages" VALUES(180,14,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án The Global City! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-27 03:59:54.837066');
INSERT INTO "zalo_messages" VALUES(181,14,'CUSTOMER','Le Hoang Phuc Loc','Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?','2026-11-27 04:22:19.228823');
INSERT INTO "zalo_messages" VALUES(182,14,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-11-27 04:22:20.228823');
INSERT INTO "zalo_messages" VALUES(183,15,'CUSTOMER','Khách Facebook 6302','"Chào bạn, tư vấn giá căn 2 phòng ngủ Masteri Centre Point giúp mình với!"','2026-11-27 04:35:18.566852');
INSERT INTO "zalo_messages" VALUES(184,15,'BOT','AI PropAnalytics Bot','🏢 BẢNG GIÁ THAM KHẢO DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):
• Căn Studio (30 - 35m²): Từ 1.4 - 1.8 tỷ
• Căn 1PN+1 (47 - 52m²): Từ 2.1 - 2.6 tỷ
• Căn 2PN (59 - 70m²): Từ 2.8 - 3.7 tỷ
• Căn 3PN (81 - 108m²): Từ 4.2 - 6.5 tỷ
👉 Chính sách ưu đãi tháng này: Tặng gói nội thất lên đến 150 triệu, ngân hàng hỗ trợ vay 70%, ân hạn nợ gốc 24 tháng! Anh/Chị quan tâm phân khu Origami hay Beverly ạ?','2026-11-27 04:35:19.566852');
INSERT INTO "zalo_messages" VALUES(185,15,'STAFF','Lê Hoàng Phúc Lộc','Anh muốn đăng ký đi xem nhà mẫu Vinhomes cuối tuần này','2026-11-27 06:00:31.653289');
INSERT INTO "zalo_messages" VALUES(186,13,'CUSTOMER','Phúc Lộc Lê Hoàng','Thủ tục đặt cọc giữ chỗ căn 3PN như thế nào vậy em?','2026-11-27 06:01:11.262536');
INSERT INTO "zalo_messages" VALUES(187,13,'BOT','AI PropAnalytics Bot','📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi giới được ủy quyền chính thức từ CĐT.
3. Phòng Kế Toán sẽ xuất Phiếu Thu & Biên Nhận Cọc điện tử gửi qua Zalo cho Anh/Chị trong vòng 10 phút.
Anh/Chị gửi em thông tin CMND/CCCD để lên phiếu cọc nhé!','2026-11-27 06:01:12.262536');
INSERT INTO "zalo_messages" VALUES(188,13,'STAFF','Lê Hoàng Phúc Lộc','Thủ tục đặt cọc giữ chỗ căn 3PN như thế nào vậy em?','2026-11-27 06:01:37.185677');
INSERT INTO "zalo_messages" VALUES(189,13,'CUSTOMER','Phúc Lộc Lê Hoàng','thế thủ tục đặt cọc bên e như thế nào','2026-11-27 06:02:27.165397');
INSERT INTO "zalo_messages" VALUES(190,13,'BOT','AI PropAnalytics Bot','📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi giới được ủy quyền chính thức từ CĐT.
3. Phòng Kế Toán sẽ xuất Phiếu Thu & Biên Nhận Cọc điện tử gửi qua Zalo cho Anh/Chị trong vòng 10 phút.
Anh/Chị gửi em thông tin CMND/CCCD để lên phiếu cọc nhé!','2026-11-27 06:02:28.165397');
INSERT INTO "zalo_messages" VALUES(191,13,'CUSTOMER','Phúc Lộc Lê Hoàng','/menu','2026-11-27 06:22:08.273195');
INSERT INTO "zalo_messages" VALUES(192,13,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-27 06:22:09.273195');
INSERT INTO "zalo_messages" VALUES(193,13,'STAFF','Lê Hoàng Phúc Lộc','bạn cần mình tư vấn không ạ?','2026-11-27 08:43:25.329844');
INSERT INTO "zalo_messages" VALUES(194,15,'STAFF','Lê Hoàng Phúc Lộc','bạn cần mình tư vấn gì k ạ','2026-11-27 08:52:16.013221');
INSERT INTO "zalo_messages" VALUES(195,15,'CUSTOMER','Khách Facebook 6302','🏢 Bảng giá Vinhomes','2026-11-27 08:55:33.685129');
INSERT INTO "zalo_messages" VALUES(196,15,'BOT','AI PropAnalytics Bot','🏢 <b>BẢNG GIÁ DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):</b>
━━━━━━━━━━━━━━━━━━━━━━
• <b>Căn Studio (30 - 35m²):</b> 1.6 - 2.1 tỷ
• <b>Căn 1PN+1 (46 - 51m²):</b> 2.3 - 2.8 tỷ
• <b>Căn 2PN - 2WC (59 - 70m²):</b> 2.9 - 3.8 tỷ
• <b>Căn 3PN (81 - 108m²):</b> 4.2 - 6.5 tỷ
• <b>Nhà phố / Biệt thự The Manhattan:</b> 18 - 45 tỷ

✨ <b>Tiện ích:</b> Đại công viên 36ha, Vincom Mega Mall, VinBus điện, Bệnh viện Vinmec, Trường học Vinschool.

👉 Gõ /nhamau để đăng ký xem nhà mẫu hoặc /chinhsach để xem gói vay 0%.','2026-11-27 08:56:33.685129');
INSERT INTO "zalo_messages" VALUES(197,15,'STAFF','Lê Hoàng Phúc Lộc','anh,chị cần bên e tư vấn không ạ?','2026-11-27 09:04:52.839899');
INSERT INTO "zalo_messages" VALUES(198,15,'CUSTOMER','Lê Hoàng Phúc Lộc','dạ cho e xin bảng giá bên mình','2026-11-27 09:10:34.887962');
INSERT INTO "zalo_messages" VALUES(199,15,'BOT','PropAnalytics AI Chatbot BĐS','🌟 <b>BẢNG GIÁ DỰ ÁN TRỌNG ĐIỂM - BẤT ĐỘNG SẢN LLM</b> 🌟
━━━━━━━━━━━━━━━━━━━━━━
1️⃣ <b>Vinhomes Grand Park (TP. Thủ Đức):</b>
   • Studio: 1.6 - 2.1 tỷ | 1PN+: 2.3 - 2.8 tỷ
   • 2PN: 2.9 - 3.8 tỷ | 3PN: 4.2 - 6.5 tỷ

2️⃣ <b>Masteri Centre Point (Compound cao cấp):</b>
   • 1PN: 3.2 - 3.8 tỷ | 2PN: 4.3 - 5.5 tỷ | 3PN: 6.2 - 8.2 tỷ

3️⃣ <b>The Global City (Trung tâm mới Masterise):</b>
   • Nhà phố thương mại SOHO: 38 - 55 tỷ
━━━━━━━━━━━━━━━━━━━━━━
👉 Anh/Chị bấm vào các nút bên dưới hoặc nhắn tên dự án để nhận bảng hàng chi tiết nhé!','2026-11-27 09:10:34.887962');
INSERT INTO "zalo_messages" VALUES(200,15,'CUSTOMER','Lê Hoàng Phúc Lộc','cho e hỏi gói vay bên mình như thế nào ạ?','2026-11-27 09:14:35.826330');
INSERT INTO "zalo_messages" VALUES(201,15,'BOT','PropAnalytics AI Chatbot BĐS','💳 <b>CHÍNH SÁCH THANH TOÁN & GÓI VAY NGÂN HÀNG:</b>
━━━━━━━━━━━━━━━━━━━━━━
• <b>Hỗ trợ vay ngân hàng:</b> 70% - 80% giá trị căn hộ
• <b>Ân hạn nợ gốc & Lãi suất 0%:</b> Lên đến 24 - 36 tháng
• <b>Vốn tự có ban đầu:</b> Chỉ cần chuẩn bị từ 15% - 20%
• <b>Chiết khấu thanh toán sớm:</b> 6% - 10%
• Tặng gói nội thất / Voucher VinFast lên đến 200 triệu đồng.

👉 Gõ /hotro để gặp chuyên viên tính bảng dòng tiền chi tiết theo thu nhập!','2026-11-27 09:14:35.826330');
INSERT INTO "zalo_messages" VALUES(202,15,'STAFF','Lê Hoàng Phúc Lộc','Chính sách hỗ trợ vay ngân hàng và ân hạn nợ gốc thế nào?','2026-11-27 09:15:05.283724');
INSERT INTO "zalo_messages" VALUES(203,11,'CUSTOMER','Lê Hoàng Phúc Lộc','Chào bạn, mình quan tâm căn hộ The Global City, hướng dẫn mình quy trình đặt cọc giữ chỗ 50 triệu nhé!','2026-11-27 09:15:34.184652');
INSERT INTO "zalo_messages" VALUES(204,11,'BOT','AI PropAnalytics Bot','📝 QUY TRÌNH VÀO CỌC GIỮ CHỖ (BOOKING):
1. Số tiền giữ chỗ: 50.000.000 VNĐ / căn (Được hoàn lại 100% nếu không chọn được căn ưng ý vào ngày mở bán).
2. Chuyển khoản trực tiếp vào tài khoản công ty môi giới được ủy quyền chính thức từ CĐT.
3. Phòng Kế Toán sẽ xuất Phiếu Thu & Biên Nhận Cọc điện tử gửi qua Zalo cho Anh/Chị trong vòng 10 phút.
Anh/Chị gửi em thông tin CMND/CCCD để lên phiếu cọc nhé!','2026-11-27 09:15:35.184652');
INSERT INTO "zalo_messages" VALUES(205,15,'CUSTOMER','Lê Hoàng Phúc Lộc','🏢 Bảng giá Vinhomes','2026-11-27 09:15:59.083699');
INSERT INTO "zalo_messages" VALUES(206,15,'BOT','PropAnalytics AI Chatbot BĐS','🏢 <b>BẢNG GIÁ DỰ ÁN VINHOMES GRAND PARK (TP. Thủ Đức):</b>
━━━━━━━━━━━━━━━━━━━━━━
• <b>Căn Studio (30 - 35m²):</b> 1.6 - 2.1 tỷ
• <b>Căn 1PN+1 (46 - 51m²):</b> 2.3 - 2.8 tỷ
• <b>Căn 2PN - 2WC (59 - 70m²):</b> 2.9 - 3.8 tỷ
• <b>Căn 3PN (81 - 108m²):</b> 4.2 - 6.5 tỷ
• <b>Nhà phố / Biệt thự The Manhattan:</b> 18 - 45 tỷ

✨ <b>Tiện ích:</b> Đại công viên 36ha, Vincom Mega Mall, VinBus điện, Bệnh viện Vinmec, Trường học Vinschool.

👉 Gõ /nhamau để đăng ký xem nhà mẫu hoặc /chinhsach để xem gói vay 0%.','2026-11-27 09:15:59.083699');
INSERT INTO "zalo_messages" VALUES(207,16,'CUSTOMER','Võ Quang Thiện','Alo','2026-11-30 12:50:01.987580');
INSERT INTO "zalo_messages" VALUES(208,16,'BOT','PropAnalytics AI Chatbot BĐS','🌟 <b>KÊNH TƯ VẤN BẤT ĐỘNG SẢN PHÚC LỘC LAND</b> 🌟
<i>(Hệ thống Trợ lý AI PropAnalytics hỗ trợ 24/7)</i>

📋 <b>DANH MỤC LỆNH HỖ TRỢ TRẢ LỜI NHANH:</b>
━━━━━━━━━━━━━━━━━━━━━━
1️⃣ /vinhomes - Bảng giá căn hộ Vinhomes Grand Park
2️⃣ /masteri - Bảng giá căn hộ cao cấp Masteri Centre Point
3️⃣ /globalcity - Dự án khu đô thị The Global City
4️⃣ /nhamau - Đăng ký đặt lịch tham quan nhà mẫu thực tế
5️⃣ /chinhsach - Chính sách vay ngân hàng 0% lãi suất
6️⃣ /hotro - Kết nối trực tiếp chuyên viên Sale BĐS
━━━━━━━━━━━━━━━━━━━━━━
👉 <i>Bạn có thể bấm trực tiếp vào các lệnh (/...) ở trên hoặc gõ số [1, 2, 3, 4, 5, 6] nhé!</i>','2026-11-30 12:50:01.987580');
INSERT INTO "zalo_messages" VALUES(209,16,'STAFF','Lê Hoàng Phúc Lộc','anh, chị cần em tư vấn gì không ạ?','2026-11-30 12:51:00.176493');
INSERT INTO "zalo_messages" VALUES(210,15,'CUSTOMER','Khách Facebook 6302','alo ạ','2026-11-30 16:37:31.439090');
INSERT INTO "zalo_messages" VALUES(211,15,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-30 16:37:32.439090');
INSERT INTO "zalo_messages" VALUES(212,15,'CUSTOMER','Lê Hoàng Phúc Lộc','alo ạ','2026-11-30 16:37:31.461712');
INSERT INTO "zalo_messages" VALUES(213,15,'BOT','PropAnalytics AI Chatbot BĐS','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-11-30 16:37:31.461712');
INSERT INTO "zalo_messages" VALUES(214,15,'STAFF','Lê Hoàng Phúc Lộc','da anh, chi can em tu van gi khong a?','2026-11-30 16:38:04.740009');
INSERT INTO "zalo_messages" VALUES(215,9,'CUSTOMER','Lê Hoàng Phúc Lộc','Em ơi anh thấy bài quảng cáo trên Facebook dự án Vinhomes Grand Park, gửi bảng giá 2PN cho anh nhé!','2026-12-13 11:45:55.795166');
INSERT INTO "zalo_messages" VALUES(216,9,'BOT','AI PropAnalytics Bot','🌟 BẢNG GIÁ DỰ ÁN MASTERI CENTRE POINT (Compound cao cấp nhất Vinhomes Grand Park):
• 1PN (50 - 55m²): 3.2 - 3.8 tỷ
• 2PN (68 - 77m²): 4.3 - 5.5 tỷ
• 3PN (95 - 100m²): 6.2 - 8.2 tỷ
✨ Bàn giao full nội thất chuẩn khách sạn Marriott/Kohler. Anh/Chị muốn tham quan căn hộ mẫu thực tế hay nhận mặt bằng tầng chi tiết ạ?','2026-12-13 11:45:56.795166');
INSERT INTO "zalo_messages" VALUES(217,15,'CUSTOMER','Khách Facebook 6302','alo ạ','2026-12-13 11:46:23.178466');
INSERT INTO "zalo_messages" VALUES(218,15,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-12-13 11:46:24.178466');
INSERT INTO "zalo_messages" VALUES(219,15,'CUSTOMER','Lê Hoàng Phúc Lộc','alo ạ','2026-12-13 11:46:23.194121');
INSERT INTO "zalo_messages" VALUES(220,15,'BOT','PropAnalytics AI Chatbot BĐS','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-12-13 11:46:23.194121');
INSERT INTO "zalo_messages" VALUES(221,15,'STAFF','Lê Hoàng Phúc Lộc','dạ anh chị cần e tư vấn gì không ạ?','2026-12-13 11:46:46.687282');
INSERT INTO "zalo_messages" VALUES(222,15,'CUSTOMER','Khách Facebook 6302','Dạ em muốn tìm hiểu thêm về dự án ạ','2026-12-13 11:47:19.041254');
INSERT INTO "zalo_messages" VALUES(223,15,'BOT','AI PropAnalytics Bot','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-12-13 11:47:20.041254');
INSERT INTO "zalo_messages" VALUES(224,15,'CUSTOMER','Lê Hoàng Phúc Lộc','Dạ em muốn tìm hiểu thêm về dự án ạ','2026-12-13 11:47:19.049781');
INSERT INTO "zalo_messages" VALUES(225,15,'BOT','PropAnalytics AI Chatbot BĐS','Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án Vinhomes Grand Park! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!','2026-12-13 11:47:19.049781');
CREATE INDEX ix_users_id ON users (id);
CREATE UNIQUE INDEX ix_users_email ON users (email);
CREATE INDEX ix_analyses_id ON analyses (id);
CREATE INDEX ix_analysis_posts_id ON analysis_posts (id);
CREATE INDEX ix_departments_id ON departments (id);
CREATE INDEX ix_zalo_auto_replies_keyword ON zalo_auto_replies (keyword);
CREATE INDEX ix_zalo_auto_replies_id ON zalo_auto_replies (id);
CREATE INDEX ix_zalo_customers_id ON zalo_customers (id);
CREATE UNIQUE INDEX ix_zalo_customers_zalo_id ON zalo_customers (zalo_id);
CREATE INDEX ix_zalo_conversations_id ON zalo_conversations (id);
CREATE INDEX ix_zalo_messages_id ON zalo_messages (id);
COMMIT;

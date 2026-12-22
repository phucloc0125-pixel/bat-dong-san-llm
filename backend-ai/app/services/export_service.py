import io
import os
from typing import Dict, Any, List
from datetime import datetime
import re

def _get_registered_font():
    """Đăng ký font Arial hỗ trợ tiếng Việt có dấu đầy đủ trên Windows"""
    from reportlab.pdfgen import canvas
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont

    font_regular = "Helvetica"
    font_bold = "Helvetica-Bold"

    try:
        arial_path = "C:\\Windows\\Fonts\\arial.ttf"
        arial_bold_path = "C:\\Windows\\Fonts\\arialbd.ttf"
        if os.path.exists(arial_path):
            pdfmetrics.registerFont(TTFont("ArialVN", arial_path))
            font_regular = "ArialVN"
        if os.path.exists(arial_bold_path):
            pdfmetrics.registerFont(TTFont("ArialVNBold", arial_bold_path))
            font_bold = "ArialVNBold"
        else:
            font_bold = font_regular
    except Exception as e:
        print(f"Font register notice: {e}")

    return font_regular, font_bold


async def generate_pdf_report(analysis_data: Dict[str, Any]) -> bytes:
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.units import cm
        from reportlab.lib import colors
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
        from reportlab.lib.enums import TA_CENTER, TA_LEFT

        font_name, font_bold = _get_registered_font()

        buffer = io.BytesIO()
        doc = SimpleDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=2 * cm,
            leftMargin=2 * cm,
            topMargin=2 * cm,
            bottomMargin=2 * cm
        )
        styles = getSampleStyleSheet()
        BLUE = colors.HexColor("#0F172A")
        ACCENT = colors.HexColor("#2563EB")
        LIGHT = colors.HexColor("#F8FAFC")
        BORDER = colors.HexColor("#E2E8F0")

        title_style = ParagraphStyle(
            "T", parent=styles["Title"], fontName=font_bold, fontSize=18, spaceAfter=4, textColor=BLUE, alignment=TA_CENTER
        )
        sub_style = ParagraphStyle(
            "S", parent=styles["Normal"], fontName=font_name, fontSize=10, alignment=TA_CENTER, textColor=colors.HexColor("#64748B")
        )
        h2_style = ParagraphStyle(
            "H2", parent=styles["Heading2"], fontName=font_bold, fontSize=12, spaceBefore=12, spaceAfter=6, textColor=ACCENT
        )
        body_style = ParagraphStyle(
            "B", parent=styles["Normal"], fontName=font_name, fontSize=9.5, spaceAfter=4, leading=14, textColor=colors.HexColor("#334155")
        )

        story = [
            Paragraph("BÁO CÁO PHÂN TÍCH DỮ LIỆU THỊ TRƯỜNG BẤT ĐỘNG SẢN", title_style),
            Paragraph("Hệ thống Giám sát & Phân tích Dữ liệu Mạng Xã Hội | PropAnalytics", sub_style),
            Spacer(1, 0.2 * cm),
            HRFlowable(width="100%", thickness=1.5, color=ACCENT),
            Spacer(1, 0.4 * cm),
            Paragraph("THÔNG TIN CHIẾN DỊCH PHÂN TÍCH", h2_style),
        ]

        keyword = str(analysis_data.get("keyword", "N/A"))
        created_at = analysis_data.get("created_at", "")
        created_str = created_at.strftime("%d/%m/%Y %H:%M") if hasattr(created_at, "strftime") else str(created_at)[:16]
        platforms = analysis_data.get("platforms", [])
        if isinstance(platforms, list):
            platforms_str = ", ".join([p.title() for p in platforms])
        else:
            platforms_str = str(platforms)

        ov_data = [
            [Paragraph("<b>Dự án / Từ khóa:</b>", body_style), Paragraph(f"<b>{keyword}</b>", body_style)],
            [Paragraph("<b>Nền tảng quét:</b>", body_style), Paragraph(platforms_str, body_style)],
            [Paragraph("<b>Thời gian thực hiện:</b>", body_style), Paragraph(created_str, body_style)],
            [Paragraph("<b>Tổng dung lượng mẫu:</b>", body_style), Paragraph(f"{analysis_data.get('total_posts', 0)} bài đăng & bình luận", body_style)],
        ]
        ov_table = Table(ov_data, colWidths=[5 * cm, 12 * cm])
        ov_table.setStyle(TableStyle([
            ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
            ("ROWBACKGROUNDS", (0, 0), (-1, -1), [LIGHT, colors.white]),
            ("PADDING", (0, 0), (-1, -1), 6),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ]))
        story += [ov_table, Spacer(1, 0.4 * cm), Paragraph("KẾT QUẢ PHÂN TÍCH SẮC THÁI CẢM XÚC", h2_style)]

        sent_data = [
            [Paragraph("<b>Sắc thái</b>", body_style), Paragraph("<b>Số bài viết</b>", body_style), Paragraph("<b>Tỷ lệ (%)</b>", body_style)],
            [Paragraph("Tích cực (Positive)", body_style), Paragraph(str(analysis_data.get("positive_count", 0)), body_style), Paragraph(f"{analysis_data.get('positive_pct', 0)}%", body_style)],
            [Paragraph("Tiêu cực (Negative)", body_style), Paragraph(str(analysis_data.get("negative_count", 0)), body_style), Paragraph(f"{analysis_data.get('negative_pct', 0)}%", body_style)],
            [Paragraph("Trung lập (Neutral)", body_style), Paragraph(str(analysis_data.get("neutral_count", 0)), body_style), Paragraph(f"{analysis_data.get('neutral_pct', 0)}%", body_style)],
            [Paragraph("<b>Điểm cảm xúc trung bình</b>", body_style), Paragraph("", body_style), Paragraph(f"<b>{analysis_data.get('avg_sentiment_score', 0)} / 1.0</b>", body_style)],
        ]
        sent_table = Table(sent_data, colWidths=[7 * cm, 5 * cm, 5 * cm])
        sent_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), BLUE),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT]),
            ("PADDING", (0, 0), (-1, -1), 6),
            ("ALIGN", (1, 0), (-1, -1), "CENTER"),
        ]))
        story += [sent_table, Spacer(1, 0.4 * cm)]

        ai_summary = analysis_data.get("ai_summary", "")
        if ai_summary:
            story.append(Paragraph("BÁO CÁO TÓM TẮT & NHẬN ĐỊNH DỮ LIỆU", h2_style))
            clean = re.sub(r"\*\*(.*?)\*\*", r"<b>\1</b>", str(ai_summary))
            clean = re.sub(r"[📊🔍📈💬⚠️🚨✅❌⚪]", "", clean)
            for line in clean.split("\n"):
                line = line.strip()
                if line:
                    story.append(Paragraph(line, body_style))

        recs = analysis_data.get("ai_recommendations", [])
        if recs and isinstance(recs, list):
            story.append(Spacer(1, 0.2 * cm))
            story.append(Paragraph("KHUYẾN NGHỊ CHIẾN LƯỢC CHO DOANH NGHIỆP", h2_style))
            for i, rec in enumerate(recs, 1):
                clean_rec = re.sub(r"[🚨📅🔧💰✨📱📊]", "", str(rec)).strip()
                story.append(Paragraph(f"<b>{i}.</b> {clean_rec}", body_style))

        story += [
            Spacer(1, 0.8 * cm),
            HRFlowable(width="100%", thickness=0.8, color=BORDER),
            Spacer(1, 0.2 * cm),
            Paragraph(
                f"Báo cáo được trích xuất tự động từ hệ thống PropAnalytics | Thời gian xuất: {datetime.now().strftime('%d/%m/%Y %H:%M')}",
                ParagraphStyle("Footer", parent=styles["Normal"], fontName=font_name, fontSize=8, textColor=colors.HexColor("#94A3B8"), alignment=TA_CENTER),
            ),
        ]
        doc.build(story)
        buffer.seek(0)
        return buffer.getvalue()
    except Exception as e:
        print(f"Error generating PDF: {e}")
        # Trả về trang text dự phòng nếu lỗi nghiêm trọng
        from reportlab.pdfgen import canvas
        buf = io.BytesIO()
        c = canvas.Canvas(buf, pagesize=A4)
        c.drawString(100, 750, f"BAO CAO DU AN: {analysis_data.get('keyword', '')}")
        c.drawString(100, 720, f"Tong so bai: {analysis_data.get('total_posts', 0)}")
        c.drawString(100, 700, f"Tich cuc: {analysis_data.get('positive_pct', 0)}% - Tieu cuc: {analysis_data.get('negative_pct', 0)}%")
        c.showPage()
        c.save()
        buf.seek(0)
        return buf.getvalue()


async def generate_excel_report(analysis_data: Dict[str, Any], posts: List[Dict]) -> bytes:
    try:
        import openpyxl
        from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Tổng Quan Báo Cáo"

        hf = Font(name="Arial", bold=True, color="FFFFFF", size=11)
        hfill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
        center = Alignment(horizontal="center", vertical="center")

        ws["A1"] = f"BÁO CÁO PHÂN TÍCH: {str(analysis_data.get('keyword', '')).upper()}"
        ws["A1"].font = Font(name="Arial", bold=True, size=15, color="0F172A")
        ws.merge_cells("A1:D1")
        ws["A1"].alignment = center
        ws.row_dimensions[1].height = 30

        ws["A2"] = f"Ngày trích xuất: {datetime.now().strftime('%d/%m/%Y %H:%M')}"
        ws.merge_cells("A2:D2")
        ws["A2"].alignment = center
        ws["A2"].font = Font(name="Arial", italic=True, size=10, color="64748B")

        rows = [
            ("Dự án / Từ khóa", str(analysis_data.get("keyword", ""))),
            ("Nền tảng thu thập", ", ".join(analysis_data.get("platforms", [])) if isinstance(analysis_data.get("platforms"), list) else str(analysis_data.get("platforms", ""))),
            ("Tổng số bài viết & bình luận", analysis_data.get("total_posts", 0)),
            ("Tích cực (Positive)", f"{analysis_data.get('positive_count', 0)} ({analysis_data.get('positive_pct', 0)}%)"),
            ("Tiêu cực (Negative)", f"{analysis_data.get('negative_count', 0)} ({analysis_data.get('negative_pct', 0)}%)"),
            ("Trung lập (Neutral)", f"{analysis_data.get('neutral_count', 0)} ({analysis_data.get('neutral_pct', 0)}%)"),
            ("Điểm cảm xúc trung bình", f"{analysis_data.get('avg_sentiment_score', 0)} / 1.0"),
            ("Đánh giá rủi ro khủng hoảng", "CẢNH BÁO KHỦNG HOẢNG ⚠️" if analysis_data.get("crisis_detected") else "An toàn"),
        ]

        ws.cell(row=4, column=1, value="Chỉ Số Đánh Giá").font = hf
        ws.cell(row=4, column=1).fill = hfill
        ws.cell(row=4, column=2, value="Giá Trị Thống Kê").font = hf
        ws.cell(row=4, column=2).fill = hfill

        for r, (label, val) in enumerate(rows, 5):
            ws.cell(row=r, column=1, value=label).font = Font(name="Arial", bold=True, size=10)
            ws.cell(row=r, column=2, value=val).font = Font(name="Arial", size=10)
            if r % 2 == 0:
                ws.cell(row=r, column=1).fill = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")
                ws.cell(row=r, column=2).fill = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")

        ws.column_dimensions["A"].width = 30
        ws.column_dimensions["B"].width = 45

        # Sheet 2: Danh sách bài đăng chi tiết
        ws2 = wb.create_sheet("Chi Tiết Bài Viết")
        headers = ["STT", "Nền tảng", "Tác giả", "Nội dung bài viết", "Sắc thái", "Điểm cảm xúc", "Lượt thích", "Bình luận", "Ngày đăng"]
        for c, h in enumerate(headers, 1):
            cell = ws2.cell(row=1, column=c, value=h)
            cell.font = hf
            cell.fill = hfill
            cell.alignment = center

        fills = {
            "positive": PatternFill(start_color="DCFCE7", end_color="DCFCE7", fill_type="solid"),
            "negative": PatternFill(start_color="FEE2E2", end_color="FEE2E2", fill_type="solid"),
            "neutral": PatternFill(start_color="F1F5F9", end_color="F1F5F9", fill_type="solid"),
        }
        for i, p in enumerate(posts[:500], 1):
            pa = p.get("posted_at", "")
            date_str = pa.strftime("%d/%m/%Y") if hasattr(pa, "strftime") else str(pa)[:10]
            data = [
                i,
                str(p.get("platform", "")).upper(),
                p.get("author", "Ẩn danh"),
                p.get("content", ""),
                "Tích cực" if p.get("sentiment") == "positive" else "Tiêu cực" if p.get("sentiment") == "negative" else "Trung lập",
                p.get("sentiment_score", 0),
                p.get("likes", 0),
                p.get("comments", 0),
                date_str
            ]
            fill = fills.get(p.get("sentiment", "neutral"), fills["neutral"])
            for c, v in enumerate(data, 1):
                cell = ws2.cell(row=i + 1, column=c, value=v)
                cell.font = Font(name="Arial", size=9)
                if c == 5:
                    cell.fill = fill

        ws2.column_dimensions["A"].width = 6
        ws2.column_dimensions["B"].width = 12
        ws2.column_dimensions["C"].width = 20
        ws2.column_dimensions["D"].width = 65
        ws2.column_dimensions["E"].width = 14
        ws2.column_dimensions["F"].width = 14
        ws2.column_dimensions["G"].width = 12
        ws2.column_dimensions["H"].width = 12
        ws2.column_dimensions["I"].width = 14

        buf = io.BytesIO()
        wb.save(buf)
        buf.seek(0)
        return buf.getvalue()
    except Exception as e:
        print(f"Error generating Excel: {e}")
        return f"Excel Error: {str(e)}".encode("utf-8")

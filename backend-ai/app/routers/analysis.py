from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, status
from sqlalchemy.orm import Session
from typing import List
from app.database.postgresql import get_db, SessionLocal
from app.schemas.analysis import AnalysisCreate, AnalysisResponse, AnalysisSummary
from app.models.analysis import Analysis, AnalysisPost, AnalysisStatus
from app.models.user import User, UserRole
from app.middleware.auth_middleware import get_current_user
from app.services.crawler_service import run_full_crawl
from app.services.sentiment_service import analyze_posts_batch, compute_analysis_stats
from app.services.insight_service import generate_ai_summary, generate_recommendations, detect_crisis
from app.services.export_service import generate_pdf_report, generate_excel_report
from fastapi.responses import Response
from datetime import datetime, timezone
import asyncio
import logging

router = APIRouter(prefix="/api/analysis", tags=["Analysis"])
logger = logging.getLogger(__name__)

analysis_progress: dict = {}

async def run_analysis_task(analysis_id: int, keyword: str, platforms: List[str]):
    db = SessionLocal()
    try:
        analysis_progress[analysis_id] = {"progress": 10, "stage": "Bắt đầu thu thập dữ liệu..."}
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
        if not analysis:
            return
        
        analysis.status = AnalysisStatus.RUNNING
        db.commit()
        
        async def progress_cb(pct, platform, current, total):
            analysis_progress[analysis_id] = {
                "progress": min(60, 10 + int(pct * 0.5)),
                "stage": f"Đang cào dữ liệu từ {platform.title()} ({current}/{total})..."
            }
        
        raw_posts = await run_full_crawl(keyword, platforms, progress_callback=progress_cb)
        
        analysis_progress[analysis_id] = {"progress": 70, "stage": "AI đang phân tích cảm xúc & trích xuất từ khóa..."}
        await asyncio.sleep(0.3)
        
        analyzed_posts = analyze_posts_batch(raw_posts)
        stats = compute_analysis_stats(analyzed_posts)
        
        analysis_progress[analysis_id] = {"progress": 85, "stage": "AI Agent đang tổng hợp Insights & Khuyến nghị..."}
        await asyncio.sleep(0.3)
        
        ai_summary = generate_ai_summary(keyword, stats, analyzed_posts)
        recommendations = generate_recommendations(keyword, stats, analyzed_posts)
        crisis = detect_crisis(stats)
        
        analysis_progress[analysis_id] = {"progress": 95, "stage": "Đang lưu trữ dữ liệu vào hệ thống..."}
        
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
        if analysis:
            analysis.status = AnalysisStatus.COMPLETED
            analysis.total_posts = stats["total_posts"]
            analysis.positive_count = stats["positive_count"]
            analysis.negative_count = stats["negative_count"]
            analysis.neutral_count = stats["neutral_count"]
            analysis.positive_pct = stats["positive_pct"]
            analysis.negative_pct = stats["negative_pct"]
            analysis.neutral_pct = stats["neutral_pct"]
            analysis.avg_sentiment_score = stats["avg_sentiment_score"]
            analysis.top_keywords = stats["top_keywords"]
            analysis.trend_data = stats["trend_data"]
            analysis.platform_distribution = stats["platform_distribution"]
            analysis.ai_summary = ai_summary
            analysis.ai_recommendations = recommendations
            analysis.crisis_detected = 1 if crisis else 0
            analysis.completed_at = datetime.now(timezone.utc)
            
            for post_data in analyzed_posts[:100]:
                post = AnalysisPost(
                    analysis_id=analysis_id,
                    platform=post_data["platform"],
                    content=post_data["content"],
                    author=post_data.get("author"),
                    url=post_data.get("url"),
                    likes=post_data.get("likes", 0),
                    comments=post_data.get("comments", 0),
                    shares=post_data.get("shares", 0),
                    sentiment=post_data["sentiment"],
                    sentiment_score=post_data["sentiment_score"],
                    posted_at=post_data.get("posted_at"),
                )
                db.add(post)
            db.commit()
        
        analysis_progress[analysis_id] = {"progress": 100, "stage": "Phân tích hoàn tất!", "done": True}
    except Exception as e:
        logger.error(f"Analysis error: {e}")
        analysis_progress[analysis_id] = {"progress": 0, "stage": f"Lỗi: {str(e)}", "error": True}
        analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
        if analysis:
            analysis.status = AnalysisStatus.FAILED
            db.commit()
    finally:
        db.close()

@router.post("/", response_model=dict, status_code=status.HTTP_202_ACCEPTED)
def create_analysis(
    analysis_create: AnalysisCreate,
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not analysis_create.platforms:
        raise HTTPException(status_code=400, detail="Vui lòng chọn ít nhất một nền tảng MXH")
    
    analysis = Analysis(
        user_id=current_user.id,
        keyword=analysis_create.keyword,
        platforms=analysis_create.platforms,
        status=AnalysisStatus.PENDING,
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    
    background_tasks.add_task(
        run_analysis_task,
        analysis.id,
        analysis_create.keyword,
        analysis_create.platforms,
    )
    return {"analysis_id": analysis.id, "message": "Quá trình phân tích đã bắt đầu"}

@router.get("/progress/{analysis_id}")
def get_progress(analysis_id: int, current_user: User = Depends(get_current_user)):
    return analysis_progress.get(analysis_id, {"progress": 0, "stage": "Đang chuẩn bị..."})

@router.get("/", response_model=List[AnalysisSummary])
def get_analyses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.role == UserRole.ADMIN:
        analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).limit(100).all()
    else:
        analyses = db.query(Analysis).filter(Analysis.user_id == current_user.id).order_by(Analysis.created_at.desc()).limit(50).all()
    return [AnalysisSummary.model_validate(a) for a in analyses]

@router.get("/{analysis_id}", response_model=AnalysisResponse)
def get_analysis(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Không tìm thấy bản ghi phân tích")
    if current_user.role != UserRole.ADMIN and analysis.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Không có quyền truy cập bản ghi này")
    return AnalysisResponse.model_validate(analysis)

@router.get("/{analysis_id}/posts")
def get_analysis_posts(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Không tìm thấy bản ghi phân tích")
    if current_user.role != UserRole.ADMIN and analysis.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Không có quyền truy cập")
    
    return db.query(AnalysisPost).filter(AnalysisPost.analysis_id == analysis_id).limit(100).all()

import unicodedata
import re

def _safe_filename(text: str) -> str:
    """Chuyển chuỗi tiếng Việt có dấu thành không dấu an toàn cho HTTP Header"""
    text = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode('ascii')
    text = re.sub(r'[^\w\s-]', '', text).strip().replace(' ', '_')
    return text or 'du_an'

@router.get("/{analysis_id}/export/pdf")
async def export_pdf(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Không tìm thấy bản ghi")
    if current_user.role != UserRole.ADMIN and analysis.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Không có quyền truy cập")
    
    data = {c.name: getattr(analysis, c.name) for c in Analysis.__table__.columns}
    pdf_bytes = await generate_pdf_report(data)
    safe_name = _safe_filename(analysis.keyword)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=report_{safe_name}_{analysis.id}.pdf"}
    )

@router.get("/{analysis_id}/export/excel")
async def export_excel(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Không tìm thấy bản ghi")
    if current_user.role != UserRole.ADMIN and analysis.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Không có quyền truy cập")
    
    posts_res = db.query(AnalysisPost).filter(AnalysisPost.analysis_id == analysis_id).all()
    posts_list = [{"platform": p.platform, "content": p.content, "author": p.author,
                   "likes": p.likes, "comments": p.comments, "shares": p.shares,
                   "sentiment": p.sentiment, "sentiment_score": p.sentiment_score,
                   "posted_at": p.posted_at} for p in posts_res]
    
    data = {c.name: getattr(analysis, c.name) for c in Analysis.__table__.columns}
    excel_bytes = await generate_excel_report(data, posts_list)
    safe_name = _safe_filename(analysis.keyword)
    return Response(
        content=excel_bytes,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename=report_{safe_name}_{analysis.id}.xlsx"}
    )

@router.delete("/{analysis_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_analysis(
    analysis_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Không tìm thấy phân tích")
    if current_user.role != UserRole.ADMIN and analysis.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Không có quyền truy cập")
    db.delete(analysis)
    db.commit()

from pydantic import BaseModel

class CompareRequest(BaseModel):
    ids: List[int]

@router.post("/compare")
def compare_analyses(
    req: CompareRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if len(req.ids) < 2:
        raise HTTPException(status_code=400, detail="Vui lòng chọn ít nhất 2 dự án để so sánh")
    
    analyses = db.query(Analysis).filter(Analysis.id.in_(req.ids)).all()
    if not analyses:
        raise HTTPException(status_code=404, detail="Không tìm thấy các dự án tương ứng")
    
    total_market_posts = sum(a.total_posts for a in analyses) or 1
    comparison_data = []
    
    for a in analyses:
        share_of_voice = round((a.total_posts / total_market_posts) * 100, 1)
        score = round((a.positive_pct * 1.5) - (a.negative_pct * 2) + (share_of_voice * 0.5), 1)
        comparison_data.append({
            "id": a.id,
            "keyword": a.keyword,
            "total_posts": a.total_posts,
            "share_of_voice": share_of_voice,
            "positive_pct": a.positive_pct,
            "negative_pct": a.negative_pct,
            "neutral_pct": a.neutral_pct,
            "avg_sentiment_score": a.avg_sentiment_score,
            "crisis_detected": a.crisis_detected,
            "platforms": a.platforms,
            "top_keywords": (a.top_keywords or [])[:6],
            "winner_score": score
        })
    
    comparison_data.sort(key=lambda x: x["winner_score"], reverse=True)
    
    return {
        "projects": comparison_data,
        "market_leader": comparison_data[0]["keyword"] if comparison_data else None,
        "total_posts": total_market_posts
    }


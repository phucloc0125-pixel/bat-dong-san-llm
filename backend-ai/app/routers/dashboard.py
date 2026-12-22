from fastapi import APIRouter, Depends, Query, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional
from app.database.postgresql import get_db
from app.models.analysis import Analysis, AnalysisStatus
from app.models.user import User, UserRole
from app.middleware.auth_middleware import get_current_user
from app.services.hcmc_market_data import (
    get_hcmc_market_payload,
    generate_hcmc_market_excel,
    update_district_market_data,
    reset_hcmc_market_overrides,
)

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/stats")
def get_dashboard_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.role == UserRole.ADMIN:
        base_query = db.query(Analysis)
        user_cnt = db.query(func.count(User.id)).scalar() or 0
    else:
        base_query = db.query(Analysis).filter(Analysis.user_id == current_user.id)
        user_cnt = 1
    
    total_analyses = base_query.count()
    completed_analyses = base_query.filter(Analysis.status == AnalysisStatus.COMPLETED).count()
    crisis_count = base_query.filter(Analysis.crisis_detected == 1).count()
    total_posts = base_query.with_entities(func.sum(Analysis.total_posts)).scalar() or 0
    
    recent_analyses = base_query.order_by(Analysis.created_at.desc()).limit(5).all()
    
    return {
        "total_analyses": total_analyses,
        "completed_analyses": completed_analyses,
        "crisis_count": crisis_count,
        "total_posts_analyzed": int(total_posts),
        "total_users": user_cnt,
        "recent_analyses": [
            {
                "id": a.id,
                "keyword": a.keyword,
                "status": a.status.value,
                "positive_pct": a.positive_pct,
                "negative_pct": a.negative_pct,
                "total_posts": a.total_posts,
                "crisis_detected": a.crisis_detected,
                "created_at": a.created_at,
            }
            for a in recent_analyses
        ]
    }


@router.get("/hcmc-market")
def get_hcmc_market_analysis(
    region: Optional[str] = Query(default="ALL", description="TRUNG_TAM, KHU_DONG, KHU_NAM, KHU_TAY, KHU_BAC, ALL"),
    property_type: Optional[str] = Query(default="ALL"),
):
    """
    Trả về dữ liệu thị trường BĐS TP.HCM thực tế (2025-2026) chia theo 5 khu vực & 3 loại hình:
    Đất thổ cư, Đất nông nghiệp, Căn hộ chung cư kèm nguồn trích dẫn (NQ 87/2025, Batdongsan.com.vn, CBRE, DKRA).
    """
    return get_hcmc_market_payload(region=region, property_type=property_type)


@router.get("/hcmc-market/export-excel")
def export_hcmc_market_excel():
    """Xuất file Excel (.xlsx) tổng hợp biến động giá đất & chung cư TP.HCM theo khu vực."""
    excel_bytes = generate_hcmc_market_excel()
    return Response(
        content=excel_bytes,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={
            "Content-Disposition": 'attachment; filename="Bao_Cao_Gia_Dat_BDS_TPHCM_2026.xlsx"'
        },
    )


class HcmcDistrictUpdateIn(BaseModel):
    property_type: str  # "tho_cu" | "nong_nghiep" | "chung_cu"
    market_price_min: Optional[float] = None
    market_price_max: Optional[float] = None
    avg_price: Optional[float] = None
    state_price_2026: Optional[str] = None
    change_pct: Optional[float] = None
    primary_price: Optional[float] = None
    secondary_price: Optional[float] = None
    price_range: Optional[str] = None
    primary_change_pct: Optional[float] = None
    secondary_change_pct: Optional[float] = None
    analysis: Optional[str] = None


@router.put("/hcmc-market/district/{district_id}")
def update_hcmc_district_price(district_id: str, payload: HcmcDistrictUpdateIn):
    """Cập nhật giá đất / tỷ lệ tăng giảm của một quận/huyện TP.HCM và tính lại toàn bộ biểu đồ."""
    try:
        return update_district_market_data(
            district_id=district_id,
            property_type=payload.property_type,
            updates=payload.model_dump(exclude={"property_type"}),
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/hcmc-market/reset")
def reset_hcmc_market_data():
    """Khôi phục số liệu TP.HCM về dữ liệu chuẩn gốc (NQ 87/2025, Batdongsan.com.vn, CBRE)."""
    return reset_hcmc_market_overrides()

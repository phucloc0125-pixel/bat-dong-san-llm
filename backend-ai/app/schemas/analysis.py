from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from app.models.analysis import AnalysisStatus


class AnalysisCreate(BaseModel):
    keyword: str
    platforms: List[str]


class AnalysisResponse(BaseModel):
    id: int
    keyword: str
    platforms: List[str]
    status: AnalysisStatus
    total_posts: int
    positive_count: int
    negative_count: int
    neutral_count: int
    positive_pct: float
    negative_pct: float
    neutral_pct: float
    avg_sentiment_score: float
    top_keywords: List[Dict[str, Any]]
    trend_data: List[Dict[str, Any]]
    platform_distribution: Dict[str, Any]
    ai_summary: Optional[str]
    ai_recommendations: List[str]
    crisis_detected: int
    created_at: datetime
    completed_at: Optional[datetime]

    model_config = {"from_attributes": True}


class AnalysisSummary(BaseModel):
    id: int
    keyword: str
    platforms: List[str]
    status: AnalysisStatus
    total_posts: int
    positive_pct: float
    negative_pct: float
    crisis_detected: int
    created_at: datetime

    model_config = {"from_attributes": True}

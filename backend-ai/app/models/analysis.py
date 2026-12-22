from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON, Enum as SAEnum
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import enum
from app.database.postgresql import Base


class AnalysisStatus(str, enum.Enum):
    PENDING = "PENDING"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"


class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    keyword = Column(String(255), nullable=False)
    platforms = Column(JSON, nullable=False, default=list)
    status = Column(SAEnum(AnalysisStatus), default=AnalysisStatus.PENDING)
    total_posts = Column(Integer, default=0)
    positive_count = Column(Integer, default=0)
    negative_count = Column(Integer, default=0)
    neutral_count = Column(Integer, default=0)
    positive_pct = Column(Float, default=0.0)
    negative_pct = Column(Float, default=0.0)
    neutral_pct = Column(Float, default=0.0)
    avg_sentiment_score = Column(Float, default=0.0)
    top_keywords = Column(JSON, default=list)
    trend_data = Column(JSON, default=list)
    platform_distribution = Column(JSON, default=dict)
    ai_summary = Column(Text, nullable=True)
    ai_recommendations = Column(JSON, default=list)
    crisis_detected = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    completed_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship("User", back_populates="analyses")
    posts = relationship("AnalysisPost", back_populates="analysis", cascade="all, delete-orphan")


class AnalysisPost(Base):
    __tablename__ = "analysis_posts"

    id = Column(Integer, primary_key=True, index=True)
    analysis_id = Column(Integer, ForeignKey("analyses.id"), nullable=False)
    platform = Column(String(100), nullable=False)
    content = Column(Text, nullable=False)
    author = Column(String(255), nullable=True)
    url = Column(String(500), nullable=True)
    likes = Column(Integer, default=0)
    comments = Column(Integer, default=0)
    shares = Column(Integer, default=0)
    sentiment = Column(String(20), nullable=False)
    sentiment_score = Column(Float, default=0.0)
    posted_at = Column(DateTime(timezone=True), nullable=True)
    collected_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    analysis = relationship("Analysis", back_populates="posts")

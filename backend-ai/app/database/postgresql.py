from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from app.config import settings

# Sử dụng engine SQLite tiêu chuẩn để không bị phụ thuộc vào greenlet C-extension
DATABASE_URL = "sqlite:///./realestate_analytics.db"

engine = create_engine(
    DATABASE_URL,
    echo=False,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

class Base(DeclarativeBase):
    pass

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def create_tables():
    from app.models.user import User
    from app.models.analysis import Analysis, AnalysisPost
    Base.metadata.create_all(bind=engine)

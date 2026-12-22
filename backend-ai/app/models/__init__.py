from app.models.user import User, UserRole
from app.models.analysis import Analysis, AnalysisPost, AnalysisStatus
from app.models.zalo import (
    Department,
    DepartmentType,
    ZaloCustomer,
    LeadStatus,
    ZaloConversation,
    ZaloMessage,
    ZaloAutoReply,
)

__all__ = [
    "User",
    "UserRole",
    "Analysis",
    "AnalysisPost",
    "AnalysisStatus",
    "Department",
    "DepartmentType",
    "ZaloCustomer",
    "LeadStatus",
    "ZaloConversation",
    "ZaloMessage",
    "ZaloAutoReply",
]

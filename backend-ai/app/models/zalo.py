from __future__ import annotations

import enum
from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Enum as SAEnum, ForeignKey, Float, Text
from sqlalchemy.orm import relationship

from app.database.postgresql import Base


class DepartmentType(str, enum.Enum):
    DIRECTOR = "DIRECTOR"              # Phòng Giám Đốc (Quản lý chung & Thống kê)
    CONSULTATION = "CONSULTATION"      # Phòng Tư Vấn AI (Tiếp nhận Zalo 24/7)
    SALES = "SALES"                    # Phòng Môi Giới / Sale (Chốt cọc, dẫn xem nhà)
    ACCOUNTING = "ACCOUNTING"          # Phòng Kế Toán (Cọc, hợp đồng mua bán)
    MARKET_ANALYSIS = "MARKET_ANALYSIS"# Phòng Phân Tích Dữ Liệu & Dư Luận BĐS


class LeadStatus(str, enum.Enum):
    NEW_LEAD = "NEW_LEAD"                          # Khách mới hỏi trên Zalo
    CONSULTING = "CONSULTING"                      # Đang được AI/Sale tư vấn
    VISITED_MODEL_HOUSE = "VISITED_MODEL_HOUSE"    # Đã book/đi xem nhà mẫu
    DEPOSITED = "DEPOSITED"                        # Đã vào cọc giữ chỗ
    CLOSED = "CLOSED"                              # Giao dịch thành công / Đóng


class Department(Base):
    __tablename__ = "departments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    description = Column(String(1000), nullable=True)
    type = Column(SAEnum(DepartmentType), nullable=False, unique=True)
    color = Column(String(20), default="#3b82f6", nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)

    conversations = relationship("ZaloConversation", back_populates="department")
    customers = relationship("ZaloCustomer", back_populates="department")


class ZaloCustomer(Base):
    __tablename__ = "zalo_customers"

    id = Column(Integer, primary_key=True, index=True)
    zalo_id = Column(String(255), unique=True, index=True, nullable=False)
    display_name = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=True)
    email = Column(String(255), nullable=True)
    interested_project = Column(String(255), default="Vinhomes Grand Park", nullable=True)
    budget = Column(String(100), nullable=True)  # vd: "2 - 3 tỷ", "5 - 7 tỷ"
    channel = Column(String(50), default="ZALO", nullable=False)  # "TIKTOK", "FACEBOOK", "ZALO"
    avatar_url = Column(String(500), nullable=True)
    status = Column(SAEnum(LeadStatus), default=LeadStatus.NEW_LEAD, nullable=False)
    department_id = Column(Integer, ForeignKey("departments.id"), nullable=True)
    notes = Column(Text, nullable=True)
    total_deals = Column(Integer, default=0, nullable=False)
    total_value = Column(Float, default=0.0, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    department = relationship("Department", back_populates="customers")
    conversations = relationship("ZaloConversation", back_populates="customer")


class ZaloConversation(Base):
    __tablename__ = "zalo_conversations"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("zalo_customers.id"), nullable=False)
    department_id = Column(Integer, ForeignKey("departments.id"), nullable=True)
    channel = Column(String(50), default="ZALO", nullable=False)  # "TIKTOK", "FACEBOOK", "ZALO"
    is_bot_handling = Column(Boolean, default=True, nullable=False)
    last_message = Column(String(2000), nullable=True)
    last_message_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    unread_count = Column(Integer, default=0, nullable=False)
    status = Column(String(50), default="OPEN", nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    customer = relationship("ZaloCustomer", back_populates="conversations")
    department = relationship("Department", back_populates="conversations")
    messages = relationship("ZaloMessage", back_populates="conversation", order_by="ZaloMessage.created_at")


class ZaloMessage(Base):
    __tablename__ = "zalo_messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("zalo_conversations.id"), nullable=False)
    sender_type = Column(String(20), nullable=False)  # "CUSTOMER", "BOT", "STAFF"
    sender_name = Column(String(255), nullable=True)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    conversation = relationship("ZaloConversation", back_populates="messages")


class ZaloAutoReply(Base):
    __tablename__ = "zalo_auto_replies"

    id = Column(Integer, primary_key=True, index=True)
    keyword = Column(String(255), nullable=False, index=True)
    response_text = Column(Text, nullable=False)
    related_project = Column(String(255), nullable=True)  # vd: "Vinhomes Grand Park", "Chung"
    target_department = Column(SAEnum(DepartmentType), default=DepartmentType.CONSULTATION, nullable=False)
    priority = Column(Integer, default=10, nullable=False)
    trigger_count = Column(Integer, default=0, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

from sqlalchemy import Column, String, Integer, Boolean, DateTime, Text, ForeignKey, Float, JSON, Enum as SQLEnum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base
import enum

class UserRole(str, enum.Enum):
    ADMIN = "admin"
    EDITOR = "editor"
    VIEWER = "viewer"

class CardStatus(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"

class ContentType(str, enum.Enum):
    NEWS = "news"
    PRODUCT = "product"
    VIDEO = "video"
    CASE_STUDY = "case_study"
    PROMOTION = "promotion"
    EVENT = "event"
    PRICING = "pricing"
    TEAM = "team"

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True)
    email = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    role = Column(SQLEnum(UserRole), default=UserRole.VIEWER)
    password_hash = Column(String, nullable=False)
    avatar_url = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    cards = relationship("Card", back_populates="owner")
    employees = relationship("Employee", back_populates="user")

class Card(Base):
    __tablename__ = "cards"
    
    id = Column(String, primary_key=True)
    card_id = Column(String, unique=True, nullable=False, index=True)  # Unique card identifier
    owner_id = Column(String, ForeignKey("users.id"), nullable=False)
    marker_id = Column(String, ForeignKey("markers.id"), nullable=True)
    
    # Profile
    name = Column(String, nullable=False)
    title = Column(String)
    company = Column(String)
    bio = Column(Text)
    email = Column(String)
    phone = Column(String)
    linkedin = Column(String)
    whatsapp = Column(String)
    website = Column(String)
    portfolio = Column(String)
    
    # Region & Language
    region = Column(String, default="ZA")
    language = Column(String, default="en")
    
    # Status
    status = Column(SQLEnum(CardStatus), default=CardStatus.ACTIVE)
    
    # Content links
    content_ids = Column(JSON, default=list)  # List of content IDs to display
    
    # Analytics
    scan_count = Column(Integer, default=0)
    contact_saves = Column(Integer, default=0)
    meeting_bookings = Column(Integer, default=0)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    owner = relationship("User", back_populates="cards")
    marker = relationship("Marker", back_populates="cards")
    analytics = relationship("CardAnalytics", back_populates="card")

class Marker(Base):
    __tablename__ = "markers"
    
    id = Column(String, primary_key=True)
    marker_id = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False)  # business_card, shirt, hoodie, cap, poster, etc.
    description = Column(Text)
    image_url = Column(String)  # Target image for AR tracking
    pattern_url = Column(String)  # MindAR pattern file
    config = Column(JSON, default=dict)  # AR scene configuration
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    cards = relationship("Card", back_populates="marker")
    employees = relationship("Employee", back_populates="marker")

class Employee(Base):
    __tablename__ = "employees"
    
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    marker_id = Column(String, ForeignKey("markers.id"), nullable=True)
    
    # Profile
    name = Column(String, nullable=False)
    position = Column(String)
    department = Column(String)
    skills = Column(JSON, default=list)
    portfolio = Column(String)
    calendar_url = Column(String)
    bio = Column(Text)
    
    # Contact
    email = Column(String)
    phone = Column(String)
    linkedin = Column(String)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User", back_populates="employees")
    marker = relationship("Marker", back_populates="employees")

class Content(Base):
    __tablename__ = "content"
    
    id = Column(String, primary_key=True)
    title = Column(String, nullable=False)
    type = Column(SQLEnum(ContentType), nullable=False)
    description = Column(Text)
    body = Column(Text)
    media_url = Column(String)
    thumbnail_url = Column(String)
    tags = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    order = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class CardAnalytics(Base):
    __tablename__ = "card_analytics"
    
    id = Column(String, primary_key=True)
    card_id = Column(String, ForeignKey("cards.id"), nullable=False)
    
    # Event data
    event_type = Column(String, nullable=False)  # scan, marker_detected, contact_save, meeting_book, click, view
    event_data = Column(JSON, default=dict)
    
    # Device info
    device = Column(String)
    browser = Column(String)
    country = Column(String)
    ip_address = Column(String)
    
    # Timing
    session_id = Column(String)
    duration_ms = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    card = relationship("Card", back_populates="analytics")

class Campaign(Base):
    __tablename__ = "campaigns"
    
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    start_date = Column(DateTime(timezone=True))
    end_date = Column(DateTime(timezone=True))
    card_ids = Column(JSON, default=list)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class MediaAsset(Base):
    __tablename__ = "media_assets"
    
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False)  # 3d_model, image, video, audio, pattern
    url = Column(String, nullable=False)
    size_bytes = Column(Integer)
    asset_metadata = Column(JSON, default=dict)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

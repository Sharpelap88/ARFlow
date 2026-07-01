from fastapi import APIRouter, HTTPException, Depends, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, Any
import uuid
from datetime import datetime, timedelta

from ..database import get_db
from ..models import CardAnalytics

router = APIRouter()

class TrackEvent(BaseModel):
    event_type: str  # scan, marker_detected, contact_save, meeting_book, button_click, view
    card_id: Optional[str] = None
    button_id: Optional[str] = None
    event_data: Optional[Dict[str, Any]] = {}

@router.post("/track")
def track_event(event: TrackEvent, request: Request, db: Session = Depends(get_db)):
    # Extract device info from headers
    user_agent = request.headers.get("user-agent", "")
    forwarded = request.headers.get("x-forwarded-for", "")
    ip_address = forwarded.split(",")[0].strip() if forwarded else request.client.host if request.client else ""
    
    analytics = CardAnalytics(
        id=str(uuid.uuid4()),
        card_id=event.card_id or "anonymous",
        event_type=event.event_type,
        event_data=event.event_data,
        device=user_agent,
        browser=user_agent,
        ip_address=ip_address,
        session_id=str(uuid.uuid4()),
    )
    db.add(analytics)
    db.commit()
    
    return {"message": "Event tracked", "event_id": analytics.id}

@router.get("/dashboard")
def get_dashboard(db: Session = Depends(get_db)):
    # Time range: last 30 days
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    
    total_scans = db.query(CardAnalytics).filter(
        CardAnalytics.event_type == "scan",
        CardAnalytics.created_at >= thirty_days_ago
    ).count()
    
    total_contact_saves = db.query(CardAnalytics).filter(
        CardAnalytics.event_type == "contact_save",
        CardAnalytics.created_at >= thirty_days_ago
    ).count()
    
    total_meetings = db.query(CardAnalytics).filter(
        CardAnalytics.event_type == "meeting_book",
        CardAnalytics.created_at >= thirty_days_ago
    ).count()
    
    # Unique visitors (by session_id)
    unique_visitors = db.query(CardAnalytics.session_id).distinct().count()
    
    # Top cards
    top_cards = db.query(
        CardAnalytics.card_id,
        db.func.count(CardAnalytics.id).label("scan_count")
    ).filter(
        CardAnalytics.event_type == "scan"
    ).group_by(CardAnalytics.card_id).order_by(db.desc("scan_count")).limit(5).all()
    
    return {
        "period": "30d",
        "total_scans": total_scans,
        "total_contact_saves": total_contact_saves,
        "total_meeting_bookings": total_meetings,
        "unique_visitors": unique_visitors,
        "conversion_rate": round((total_contact_saves / max(total_scans, 1)) * 100, 2),
        "top_cards": [{"card_id": c[0], "scans": c[1]} for c in top_cards],
    }

@router.get("/card/{card_id}")
def get_card_analytics(card_id: str, db: Session = Depends(get_db)):
    events = db.query(CardAnalytics).filter(CardAnalytics.card_id == card_id).all()
    
    scans = len([e for e in events if e.event_type == "scan"])
    saves = len([e for e in events if e.event_type == "contact_save"])
    meetings = len([e for e in events if e.event_type == "meeting_book"])
    
    return {
        "card_id": card_id,
        "total_events": len(events),
        "scans": scans,
        "contact_saves": saves,
        "meeting_bookings": meetings,
        "conversion_rate": round((saves / max(scans, 1)) * 100, 2),
    }

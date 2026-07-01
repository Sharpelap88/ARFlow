from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime

from ..database import get_db
from ..models import Card, CardStatus

router = APIRouter()

# Schemas
class CardCreate(BaseModel):
    name: str
    title: str
    company: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    linkedin: Optional[str] = None
    whatsapp: Optional[str] = None
    website: Optional[str] = None
    portfolio: Optional[str] = None
    bio: Optional[str] = None

class CardUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    company: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    linkedin: Optional[str] = None
    whatsapp: Optional[str] = None
    website: Optional[str] = None
    portfolio: Optional[str] = None
    bio: Optional[str] = None
    status: Optional[str] = None

class CardResponse(BaseModel):
    id: str
    card_id: str
    name: str
    title: str
    company: Optional[str]
    email: Optional[str]
    phone: Optional[str]
    linkedin: Optional[str]
    whatsapp: Optional[str]
    website: Optional[str]
    portfolio: Optional[str]
    bio: Optional[str]
    status: str
    scan_count: int
    contact_saves: int
    meeting_bookings: int
    created_at: datetime

    class Config:
        from_attributes = True

# Helper to generate unique card ID
def generate_card_id() -> str:
    return f"XAIP-{uuid.uuid4().hex[:8].upper()}"

# Routes
@router.get("/{card_id}", response_model=CardResponse)
def get_card(card_id: str, db: Session = Depends(get_db)):
    card = db.query(Card).filter(Card.card_id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    return card

@router.post("/", response_model=CardResponse)
def create_card(card_data: CardCreate, db: Session = Depends(get_db)):
    card = Card(
        id=str(uuid.uuid4()),
        card_id=generate_card_id(),
        name=card_data.name,
        title=card_data.title,
        company=card_data.company,
        email=card_data.email,
        phone=card_data.phone,
        linkedin=card_data.linkedin,
        whatsapp=card_data.whatsapp,
        website=card_data.website,
        portfolio=card_data.portfolio,
        bio=card_data.bio,
        status=CardStatus.ACTIVE,
        owner_id="mock-user-id",  # In production, get from JWT
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

@router.put("/{card_id}", response_model=CardResponse)
def update_card(card_id: str, card_data: CardUpdate, db: Session = Depends(get_db)):
    card = db.query(Card).filter(Card.card_id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    for field, value in card_data.dict(exclude_unset=True).items():
        setattr(card, field, value)
    
    db.commit()
    db.refresh(card)
    return card

@router.delete("/{card_id}")
def delete_card(card_id: str, db: Session = Depends(get_db)):
    card = db.query(Card).filter(Card.card_id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    
    card.status = CardStatus.INACTIVE
    db.commit()
    return {"message": "Card deactivated"}

@router.get("/")
def list_cards(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    cards = db.query(Card).offset(skip).limit(limit).all()
    total = db.query(Card).count()
    return {"cards": cards, "total": total, "skip": skip, "limit": limit}

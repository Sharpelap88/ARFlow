from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from ..database import get_db

router = APIRouter()

class CardCreate(BaseModel):
    name: str
    title: str
    company: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None

class CardResponse(BaseModel):
    id: str
    card_id: str
    name: str
    title: str
    company: Optional[str]
    status: str

    class Config:
        from_attributes = True

@router.get("/{card_id}")
def get_card(card_id: str, db: Session = Depends(get_db)):
    # Return mock card data for now
    return {
        "id": card_id,
        "card_id": card_id,
        "name": "Erik Vermaak",
        "title": "Founder & CEO",
        "company": "XEQT AI",
        "email": "erik@xeqt.co.za",
        "phone": "+27 82 555 1234",
        "linkedin": "https://linkedin.com/in/erikvermaak",
        "whatsapp": "+27825551234",
        "website": "https://xeqt.co.za",
        "portfolio": "https://xeqt.co.za/portfolio",
        "bio": "Founder of XEQT AI, building the future of workflow automation and AR identity.",
        "status": "active",
        "scan_count": 0
    }

@router.post("/")
def create_card(card: CardCreate, db: Session = Depends(get_db)):
    return {"message": "Card created", "card": card}

@router.get("/")
def list_cards(db: Session = Depends(get_db)):
    return {"cards": []}

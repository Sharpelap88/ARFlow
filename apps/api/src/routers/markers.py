from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import uuid

from ..database import get_db
from ..models import Marker

router = APIRouter()

class MarkerCreate(BaseModel):
    name: str
    type: str  # business_card, shirt, hoodie, cap, poster, banner, sticker, vehicle, laptop, mousepad, notebook
    description: Optional[str] = None
    image_url: Optional[str] = None

class MarkerUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    is_active: Optional[bool] = None

VALID_MARKER_TYPES = [
    "business_card", "shirt", "hoodie", "cap", "poster", 
    "banner", "sticker", "vehicle", "laptop", "mousepad", "notebook"
]

@router.get("/{marker_id}")
def get_marker(marker_id: str, db: Session = Depends(get_db)):
    marker = db.query(Marker).filter(Marker.marker_id == marker_id).first()
    if not marker:
        raise HTTPException(status_code=404, detail="Marker not found")
    return marker

@router.post("/")
def create_marker(marker_data: MarkerCreate, db: Session = Depends(get_db)):
    if marker_data.type not in VALID_MARKER_TYPES:
        raise HTTPException(status_code=400, detail=f"Invalid marker type. Must be one of: {', '.join(VALID_MARKER_TYPES)}")
    
    marker = Marker(
        id=str(uuid.uuid4()),
        marker_id=f"MRK-{uuid.uuid4().hex[:6].upper()}",
        name=marker_data.name,
        type=marker_data.type,
        description=marker_data.description,
        image_url=marker_data.image_url,
    )
    db.add(marker)
    db.commit()
    db.refresh(marker)
    return marker

@router.put("/{marker_id}")
def update_marker(marker_id: str, marker_data: MarkerUpdate, db: Session = Depends(get_db)):
    marker = db.query(Marker).filter(Marker.marker_id == marker_id).first()
    if not marker:
        raise HTTPException(status_code=404, detail="Marker not found")
    
    for field, value in marker_data.dict(exclude_unset=True).items():
        setattr(marker, field, value)
    
    db.commit()
    db.refresh(marker)
    return marker

@router.delete("/{marker_id}")
def delete_marker(marker_id: str, db: Session = Depends(get_db)):
    marker = db.query(Marker).filter(Marker.marker_id == marker_id).first()
    if not marker:
        raise HTTPException(status_code=404, detail="Marker not found")
    
    marker.is_active = False
    db.commit()
    return {"message": "Marker deactivated"}

@router.get("/")
def list_markers(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    markers = db.query(Marker).offset(skip).limit(limit).all()
    total = db.query(Marker).count()
    return {"markers": markers, "total": total}

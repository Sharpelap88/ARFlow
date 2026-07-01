from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db

router = APIRouter()

@router.get("/")
def list_markers(db: Session = Depends(get_db)):
    return {"markers": []}

@router.get("/{marker_id}")
def get_marker(marker_id: str, db: Session = Depends(get_db)):
    return {"id": marker_id, "name": "Test Marker"}

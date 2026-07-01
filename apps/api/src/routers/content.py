from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db

router = APIRouter()

@router.get("/")
def list_content(db: Session = Depends(get_db)):
    return {"content": []}

@router.get("/{content_id}")
def get_content(content_id: str, db: Session = Depends(get_db)):
    return {"id": content_id, "title": "Test Content"}

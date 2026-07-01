from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db

router = APIRouter()

@router.get("/")
def list_qr(db: Session = Depends(get_db)):
    return {"qr": []}

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from contextlib import asynccontextmanager
import os

from .routers import auth, users, cards, markers, content, analytics, media, campaigns, employees, qr
from .database import engine, Base

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    Base.metadata.create_all(bind=engine)
    yield
    # Shutdown

app = FastAPI(
    title="XAIP API",
    description="XEQT AR Identity Platform API",
    version="0.1.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auth scheme
security = HTTPBearer(auto_error=False)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(cards.router, prefix="/api/cards", tags=["Cards"])
app.include_router(markers.router, prefix="/api/markers", tags=["Markers"])
app.include_router(content.router, prefix="/api/content", tags=["Content"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(media.router, prefix="/api/media", tags=["Media"])
app.include_router(campaigns.router, prefix="/api/campaigns", tags=["Campaigns"])
app.include_router(employees.router, prefix="/api/employees", tags=["Employees"])
app.include_router(qr.router, prefix="/api/qr", tags=["QR Codes"])

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "xaip-api"}

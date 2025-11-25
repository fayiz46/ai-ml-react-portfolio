# backend/app/main.py
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.routes import cartoonify, ocr, pneumonia, sentiment, news, anomaly

app = FastAPI(title="AI/ML Backend API")

# CORS (allow your React dev server)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure uploads directory
UPLOAD_DIR = os.path.join(os.getcwd(), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Serve uploaded and generated files to frontend
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# Include routers
app.include_router(cartoonify.router)
app.include_router(ocr.router)
app.include_router(pneumonia.router)
app.include_router(sentiment.router)
app.include_router(news.router)
app.include_router(anomaly.router)


@app.get("/")
def root():
    return {"message": "AI Backend is running successfully 🚀"}

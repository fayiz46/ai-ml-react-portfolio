from fastapi import APIRouter
from app.services.sentiment_service import analyze_sentiment

router = APIRouter(prefix="/sentiment", tags=["sentiment"])

@router.post("/")
async def sentiment(text: str):
    return await analyze_sentiment(text)

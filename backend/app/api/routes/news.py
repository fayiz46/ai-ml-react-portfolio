from fastapi import APIRouter
from app.services.news_service import classify_news

router = APIRouter(prefix="/news", tags=["news"])

@router.post("/")
async def news(text: str):
    return await classify_news(text)

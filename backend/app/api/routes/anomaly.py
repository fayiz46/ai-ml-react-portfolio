from fastapi import APIRouter
from app.services.anomaly_service import detect_anomaly

router = APIRouter(prefix="/anomaly", tags=["anomaly"])

@router.post("/")
async def anomaly(data: list):
    return await detect_anomaly(data)

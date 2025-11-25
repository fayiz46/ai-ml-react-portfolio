from fastapi import APIRouter, UploadFile, File
from app.services.pneumonia_service import predict_pneumonia

router = APIRouter(prefix="/pneumonia", tags=["pneumonia"])

@router.post("/")
async def pneumonia(file: UploadFile = File(...)):
    return await predict_pneumonia(file)

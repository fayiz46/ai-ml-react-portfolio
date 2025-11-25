from fastapi import APIRouter, UploadFile, File
from app.services.ocr_service import extract_text

router = APIRouter(prefix="/ocr", tags=["ocr"])

@router.post("/")
async def ocr(file: UploadFile = File(...)):
    return await extract_text(file)

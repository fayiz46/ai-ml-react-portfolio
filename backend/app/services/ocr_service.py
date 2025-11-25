# backend/app/services/ocr_service.py
import cv2
import pytesseract
from app.core.file_handler import save_upload

async def extract_text(file):
    path = await save_upload(file)
    img = cv2.imread(path)
    text = pytesseract.image_to_string(img)
    return {"text": text}

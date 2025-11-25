# backend/app/core/file_handler.py
import os
from fastapi import UploadFile

UPLOAD_DIR = os.path.join(os.getcwd(), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

async def save_upload(file: UploadFile) -> str:
    """
    Save uploaded file to uploads/ and return absolute path.
    """
    filename = file.filename
    # sanitize: you can add more checks
    save_path = os.path.join(UPLOAD_DIR, filename)
    with open(save_path, "wb") as f:
        f.write(await file.read())
    return save_path

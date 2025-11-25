from fastapi import APIRouter, UploadFile, File
from app.services.cartoonify_service import cartoonify_image

router = APIRouter(prefix="/cartoonify", tags=["cartoonify"])

@router.post("/")
async def cartoonify(file: UploadFile = File(...)):
    return await cartoonify_image(file)

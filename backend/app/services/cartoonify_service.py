# backend/app/services/cartoonify_service.py
import os
import cv2
from app.core.file_handler import save_upload
from app.core.utils import filename_from_path

async def cartoonify_image(file):
    # Save upload
    file_path = await save_upload(file)

    # Simple cartoonify pipeline (OpenCV)
    img = cv2.imread(file_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray = cv2.medianBlur(gray, 5)
    edges = cv2.adaptiveThreshold(gray, 255,
                                  cv2.ADAPTIVE_THRESH_MEAN_C,
                                  cv2.THRESH_BINARY, 9, 9)
    color = cv2.bilateralFilter(img, 9, 250, 250)
    cartoon = cv2.bitwise_and(color, color, mask=edges)

    base = filename_from_path(file_path)
    name, ext = os.path.splitext(base)
    out_name = f"{name}_cartoon{ext}"
    out_path = os.path.join(os.path.dirname(file_path), out_name)
    cv2.imwrite(out_path, cartoon)

    # Return accessible URL part (frontend will prefix host)
    return {"image_url": f"http://localhost:8000/uploads/{out_name}"}

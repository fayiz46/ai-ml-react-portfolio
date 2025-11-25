# backend/app/services/pneumonia_service.py
import numpy as np
import cv2
from app.core.file_handler import save_upload
from app.core.model_loader import load_keras

# adjust model filename to your real model (move into backend/models)
MODEL_NAME = "pneumonia_model.h5"

# load model lazily
_model = None
def get_model():
    global _model
    if _model is None:
        _model = load_keras(MODEL_NAME)
    return _model

async def predict_pneumonia(file):
    path = await save_upload(file)
    img = cv2.imread(path, cv2.IMREAD_COLOR)
    img = cv2.resize(img, (224,224))
    img = img.astype("float32") / 255.0
    img = np.expand_dims(img, axis=0)
    model = get_model()
    pred = model.predict(img)[0]
    # If model outputs probabilities, adapt accordingly
    return {"pneumonia_probability": float(pred[0]) if hasattr(pred, "__len__") else float(pred)}

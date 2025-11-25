# backend/app/services/anomaly_service.py
import numpy as np
from sklearn.ensemble import IsolationForest
from app.core.model_loader import load_joblib

# If you have a trained isolation forest, load it; else do a quick detection.
# For safe default, compute z-score or simple heuristic.

async def detect_anomaly(data: list):
    # Expect list of numeric values
    arr = np.array(data).reshape(-1,1)
    # If you have an isolation model saved: model = load_joblib("isolation.pkl"), use it
    # For now compute simple outlier score (distance from median)
    median = np.median(arr)
    score = float(np.mean(np.abs(arr - median)))
    return {"anomaly_score": score}

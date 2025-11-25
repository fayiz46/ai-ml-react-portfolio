# backend/app/core/model_loader.py
import os
import joblib
from tensorflow.keras.models import load_model as keras_load_model

BASE = os.path.join(os.getcwd(), "models")
_loaded = {}

def load_joblib(name: str):
    path = os.path.join(BASE, name)
    if name not in _loaded:
        _loaded[name] = joblib.load(path)
    return _loaded[name]

def load_keras(name: str):
    path = os.path.join(BASE, name)
    if name not in _loaded:
        _loaded[name] = keras_load_model(path)
    return _loaded[name]

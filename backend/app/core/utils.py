# backend/app/core/utils.py
import os

def filename_from_path(path: str) -> str:
    return os.path.basename(path)

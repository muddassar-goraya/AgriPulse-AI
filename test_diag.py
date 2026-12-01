import sys
import os
import cv2
import numpy as np
import torch
from PIL import Image

sys.path.insert(0, r"C:\Users\User\AgriPulse_AI")
from app.ai_engine import EdgeAIEngine

engine = EdgeAIEngine()

paths = [
    r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1794831918762_129f11f1.jpg",
    r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1795962129032_a7b24d1b.jpg",
    r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1795963223966_7d5d8197.jpg"
]

for p in paths:
    with open(p, "rb") as f:
        data = f.read()
    res = engine.predict(image_bytes=data, filename=os.path.basename(p))
    raw = engine.analyze_image_deep_vision(data)
    print("="*50)
    print("FILE:", os.path.basename(p))
    print("  RAW VISION:", raw)
    print("  is_valid_crop:", res.get("is_valid_crop"))
    print("  is_healthy:", res.get("is_healthy"))
    print("  disease_id:", res.get("disease_id"))
    print("  disease_name:", res.get("disease_name"))
    print("  urdu_name:", res.get("urdu_name"))

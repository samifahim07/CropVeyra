
# ==========================================
# CropVeyra AI - Production FastAPI Backend
# ONNX Runtime | CPU-only
# ==========================================

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.model_loader import load_cropveyra_model

from app.routes.prediction import router as prediction_router
from app.routes.chat import router as chat_router


# ==========================================
# Model Loading - Once at Startup
# ==========================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    model, class_to_idx, device = load_cropveyra_model()

    app.state.model = model
    app.state.class_to_idx = class_to_idx
    app.state.device = device

    yield

    # Release model reference at shutdown
    app.state.model = None


# ==========================================
# Initialize FastAPI
# ==========================================

app = FastAPI(
    title="CropVeyra AI API",
    description=(
        "Semi-Supervised Plant Disease Recognition "
        "with Uncertainty-Aware Pseudo Labels "
        "and Bilingual Agricultural AI Assistant"
    ),
    version="1.0.0",
    lifespan=lifespan
)


# ==========================================
# CORS Configuration
# ==========================================

default_origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

configured_origins = os.getenv("FRONTEND_URLS", "")

frontend_origins = [
    origin.strip().rstrip("/")
    for origin in configured_origins.split(",")
    if origin.strip()
]

allowed_origins = list(
    dict.fromkeys(default_origins + frontend_origins)
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


# ==========================================
# API Routes
# ==========================================

app.include_router(
    prediction_router,
    prefix="/api",
    tags=["Plant Disease Prediction"]
)

app.include_router(
    chat_router,
    prefix="/api",
    tags=["CropVeyra AI Chatbot"]
)


# ==========================================
# Root Endpoint
# ==========================================

@app.get("/")
async def root():

    return {
        "success": True,
        "project": "CropVeyra AI",
        "message": "CropVeyra AI API is running!",
        "inference_engine": "ONNX Runtime",
        "device": "CPU"
    }


# ==========================================
# Health Endpoint
# ==========================================

@app.get("/health")
async def health():

    model = getattr(app.state, "model", None)

    return {
        "success": True,
        "model_loaded": model is not None,
        "device": getattr(
            app.state,
            "device",
            "unavailable"
        )
    }

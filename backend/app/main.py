
# ==========================================
# CropVeyra AI - Main FastAPI Application
# ==========================================

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.model_loader import load_cropveyra_model

from app.routes.prediction import router as prediction_router
from app.routes.chat import router as chat_router


# ==========================================
# Model Loading - Application Startup
# ==========================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    # Load trained model only once
    model, class_to_idx, device = load_cropveyra_model()

    app.state.model = model
    app.state.class_to_idx = class_to_idx
    app.state.device = device

    yield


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

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# ==========================================
# Register Prediction API
# ==========================================

app.include_router(
    prediction_router,
    prefix="/api",
    tags=["Plant Disease Prediction"]
)


# ==========================================
# Register Gemini Chatbot API
# ==========================================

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
        "message": "CropVeyra AI API is running!"
    }


# ==========================================
# Health Endpoint
# ==========================================

@app.get("/health")
async def health():

    return {
        "success": True,
        "model_loaded": hasattr(app.state, "model"),
        "device": str(
            getattr(app.state, "device", "unavailable")
        )
    }

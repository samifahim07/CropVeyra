
# ==========================================
# CropVeyra - Prediction API Route
# ==========================================

from io import BytesIO

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException,
    Request
)

from PIL import Image, UnidentifiedImageError
from starlette.concurrency import run_in_threadpool

from app.predictor import predict_disease


router = APIRouter()


@router.post("/predict")
async def predict(
    request: Request,
    file: UploadFile = File(...)
):

    # Validate image content type
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image file."
        )

    try:
        image_data = await file.read()

        image = Image.open(
            BytesIO(image_data)
        ).convert("RGB")

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image."
        )

    # Get loaded model from application state
    model = request.app.state.model
    class_to_idx = request.app.state.class_to_idx
    device = request.app.state.device

    # Generate prediction without blocking event loop
    result = await run_in_threadpool(
        predict_disease,
        image,
        model,
        class_to_idx,
        device
    )

    return {
        "success": True,
        "prediction": result
    }

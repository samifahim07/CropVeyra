
# ==========================================
# CropVeyra AI - Lightweight Image Preprocessing
# ONNX CPU Inference
# ==========================================

import numpy as np
from PIL import Image


# ImageNet normalization values
MEAN = np.array(
    [0.485, 0.456, 0.406],
    dtype=np.float32
).reshape(1, 1, 3)

STD = np.array(
    [0.229, 0.224, 0.225],
    dtype=np.float32
).reshape(1, 1, 3)


def preprocess_image(image: Image.Image):

    # Convert to RGB
    image = image.convert("RGB")

    # Resize to ResNet-18 input dimensions
    image = image.resize(
        (224, 224),
        Image.Resampling.BILINEAR
    )

    # Convert to float32 [0, 1]
    image_array = np.asarray(
        image,
        dtype=np.float32
    ) / 255.0

    # ImageNet normalization
    image_array = (image_array - MEAN) / STD

    # HWC -> NCHW and add batch dimension
    image_array = np.transpose(
        image_array,
        (2, 0, 1)
    )

    image_array = np.expand_dims(
        image_array,
        axis=0
    )

    return np.ascontiguousarray(
        image_array,
        dtype=np.float32
    )

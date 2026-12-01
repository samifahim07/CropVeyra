
# ==========================================
# CropVeyra - ResNet-18 Model Loader
# ==========================================

import json
import torch
import torch.nn as nn

from pathlib import Path
from torchvision import models


# ==========================================
# Project Paths
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[2]

MODEL_PATH = (
    PROJECT_ROOT / "checkpoints" / "cropveyra_best_model.pth"
)

CLASS_MAPPING_PATH = (
    PROJECT_ROOT / "config" / "class_mapping.json"
)


# ==========================================
# Device Configuration
# ==========================================

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)


# ==========================================
# Model Loading Function
# ==========================================

def load_cropveyra_model():

    # Check required files
    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"Model checkpoint not found: {MODEL_PATH}"
        )

    if not CLASS_MAPPING_PATH.is_file():
        raise FileNotFoundError(
            f"Class mapping not found: {CLASS_MAPPING_PATH}"
        )

    # Load class mapping
    with open(CLASS_MAPPING_PATH, "r") as file:
        class_to_idx = json.load(file)

    if not isinstance(class_to_idx, dict) or not class_to_idx:
        raise ValueError("Invalid class mapping.")

    # Load checkpoint safely
    checkpoint = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    # Validate checkpoint
    required_keys = {
        "model_state_dict",
        "class_to_idx",
        "num_classes"
    }

    if not required_keys.issubset(checkpoint.keys()):
        raise ValueError("Invalid model checkpoint structure.")

    # Verify class mapping
    if checkpoint["class_to_idx"] != class_to_idx:
        raise ValueError(
            "Checkpoint and class mapping do not match."
        )

    num_classes = len(class_to_idx)

    if checkpoint["num_classes"] != num_classes:
        raise ValueError("Model class count mismatch.")

    # Initialize ResNet-18
    model = models.resnet18(weights=None)

    model.fc = nn.Linear(
        model.fc.in_features,
        num_classes
    )

    # Load trained weights
    model.load_state_dict(
        checkpoint["model_state_dict"],
        strict=True
    )

    # Prepare model for inference
    model.to(DEVICE)
    model.eval()

    return model, class_to_idx, DEVICE

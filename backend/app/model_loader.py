
# ==========================================
# CropVeyra AI - ONNX Runtime Model Loader
# CPU-only inference
# ==========================================

import json
from pathlib import Path

import onnxruntime as ort


# ==========================================
# Project Paths
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[2]

MODEL_PATH = (
    PROJECT_ROOT / "checkpoints" / "cropveyra_resnet18.onnx"
)

CLASS_MAPPING_PATH = (
    PROJECT_ROOT / "config" / "class_mapping.json"
)


# ==========================================
# Model Loading Function
# ==========================================

def load_cropveyra_model():

    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"ONNX model not found: {MODEL_PATH}"
        )

    if not CLASS_MAPPING_PATH.is_file():
        raise FileNotFoundError(
            f"Class mapping not found: {CLASS_MAPPING_PATH}"
        )

    # Load class mapping
    with open(CLASS_MAPPING_PATH, "r", encoding="utf-8") as file:
        class_to_idx = json.load(file)

    if not isinstance(class_to_idx, dict) or len(class_to_idx) != 38:
        raise ValueError("Invalid CropVeyra class mapping.")

    # Create CPU-only ONNX session
    session_options = ort.SessionOptions()

    session_options.intra_op_num_threads = 1
    session_options.inter_op_num_threads = 1
    session_options.execution_mode = (
        ort.ExecutionMode.ORT_SEQUENTIAL
    )

    session = ort.InferenceSession(
        str(MODEL_PATH),
        sess_options=session_options,
        providers=["CPUExecutionProvider"]
    )

    # Verify CPU provider
    providers = session.get_providers()

    if "CPUExecutionProvider" not in providers:
        raise RuntimeError("ONNX CPU provider unavailable.")

    # Verify model input and output
    inputs = session.get_inputs()
    outputs = session.get_outputs()

    if len(inputs) != 1 or len(outputs) != 1:
        raise ValueError("Unexpected ONNX model structure.")

    if inputs[0].name != "input":
        raise ValueError("Unexpected ONNX input name.")

    if outputs[0].name != "output":
        raise ValueError("Unexpected ONNX output name.")

    if len(class_to_idx) != 38:
        raise ValueError("Expected exactly 38 disease classes.")

    print("CropVeyra ONNX model loaded successfully.")
    print("Execution provider:", providers)
    print("Disease classes:", len(class_to_idx))

    return session, class_to_idx, "CPUExecutionProvider"

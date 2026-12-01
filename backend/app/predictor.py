
# ==========================================
# CropVeyra AI - ONNX Prediction Engine
# Top-3 Prediction + Uncertainty Estimation
# ==========================================

import numpy as np

from app.preprocessing import preprocess_image


def predict_disease(image, model, class_to_idx, device=None):

    # 1. Preprocess uploaded image
    image_array = preprocess_image(image)

    # 2. Generate ONNX prediction
    outputs = model.run(
        ["output"],
        {"input": image_array}
    )[0]

    # Stable softmax
    logits = outputs[0].astype(np.float64)

    shifted_logits = logits - np.max(logits)

    exp_logits = np.exp(shifted_logits)

    probabilities = exp_logits / np.sum(exp_logits)

    # 3. Top-3 predictions
    top_indices = np.argsort(probabilities)[::-1][:3]

    top_predictions = []

    idx_to_class = {
        int(idx): name
        for name, idx in class_to_idx.items()
    }

    for rank, predicted_idx in enumerate(top_indices):

        predicted_class = idx_to_class[int(predicted_idx)]

        plant_name, disease_name = predicted_class.split(
            "___", 1
        )

        top_predictions.append({

            "rank": rank + 1,

            "plant_name": plant_name.replace("_", " "),

            "disease_name": disease_name.replace("_", " "),

            "confidence": round(
                float(probabilities[predicted_idx]) * 100,
                2
            ),

            "predicted_class": predicted_class

        })

    # 4. Normalized entropy
    epsilon = 1e-12

    entropy = -np.sum(
        probabilities * np.log(probabilities + epsilon)
    )

    num_classes = len(probabilities)

    normalized_entropy = (
        entropy / np.log(num_classes)
    ) * 100

    # 5. Primary prediction
    best_prediction = top_predictions[0]

    # 6. Final response
    result = {

        "plant_name": best_prediction["plant_name"],

        "disease_name": best_prediction["disease_name"],

        "confidence": best_prediction["confidence"],

        "predicted_class": best_prediction["predicted_class"],

        "top_predictions": top_predictions,

        "normalized_entropy": round(
            float(normalized_entropy),
            2
        ),

        "confidence_note": (
            "Softmax confidence is not a calibrated "
            "probability of prediction correctness."
        )

    }

    return result

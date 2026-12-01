
# ==========================================
# CropVeyra AI - Advanced Prediction Engine
# Top-3 Prediction + Uncertainty Estimation
# ==========================================

import torch

from app.preprocessing import preprocess_image


def predict_disease(image, model, class_to_idx, device):

    # 1. Preprocess uploaded image
    image_tensor = preprocess_image(image)

    image_tensor = image_tensor.to(device)

    # 2. Generate predictions
    with torch.inference_mode():

        outputs = model(image_tensor)

        probabilities = torch.softmax(outputs, dim=1)

        # Get Top-3 predictions
        top_values, top_indices = torch.topk(
            probabilities,
            k=min(3, probabilities.shape[1]),
            dim=1
        )

        # Calculate normalized entropy
        epsilon = 1e-12

        entropy = -torch.sum(
            probabilities * torch.log(probabilities + epsilon),
            dim=1
        )

        num_classes = probabilities.shape[1]

        normalized_entropy = (
            entropy / torch.log(
                torch.tensor(
                    num_classes,
                    dtype=probabilities.dtype,
                    device=device
                )
            )
        ) * 100

    # 3. Reverse class mapping
    idx_to_class = {
        int(idx): name
        for name, idx in class_to_idx.items()
    }

    # 4. Build Top-3 predictions
    top_predictions = []

    for rank in range(top_indices.shape[1]):

        predicted_idx = top_indices[0, rank].item()

        predicted_class = idx_to_class[predicted_idx]

        plant_name, disease_name = predicted_class.split(
            "___", 1
        )

        top_predictions.append({

            "rank": rank + 1,

            "plant_name": plant_name.replace("_", " "),

            "disease_name": disease_name.replace("_", " "),

            "confidence": round(
                top_values[0, rank].item() * 100,
                2
            ),

            "predicted_class": predicted_class

        })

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
            normalized_entropy.item(),
            2
        ),

        "confidence_note": (
            "Softmax confidence is not a calibrated "
            "probability of prediction correctness."
        )

    }

    return result

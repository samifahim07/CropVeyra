from PIL import Image
from torchvision import transforms


# Image transformation
inference_transform = transforms.Compose([

    # Resize image
    transforms.Resize((224, 224)),

    # Convert image to tensor
    transforms.ToTensor(),

    # ImageNet normalization
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


def preprocess_image(image: Image.Image):

    # Convert image to RGB
    image = image.convert("RGB")

    # Apply transformations
    image_tensor = inference_transform(image)

    # Add batch dimension
    image_tensor = image_tensor.unsqueeze(0)

    return image_tensor

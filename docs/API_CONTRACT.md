\# CropVeyra API Contract



\## 1. Project Information



Project: CropVeyra

API: CropVeyra Backend API

Framework: FastAPI

Model: ResNet-18

Model Format: PyTorch (.pth)

Number of Classes: 38



\## 2. Base URL



Local Development:



http://127.0.0.1:8001



API Documentation:



http://127.0.0.1:8001/docs



\## 3. Available Endpoints



\### GET /



Description: Check whether the backend is running.



Response:



{

&#x20; "success": true,

&#x20; "project": "CropVeyra",

&#x20; "message": "CropVeyra API is running!"

}



\### GET /health



Description: Check backend and model loading status.



Response:



{

&#x20; "success": true,

&#x20; "model\_loaded": true,

&#x20; "device": "cpu"

}



\### POST /api/predict



Description: Predict plant disease from an uploaded leaf image.



Request:



Content-Type: multipart/form-data



Field:

\- file: Plant leaf image



Supported image formats:

\- JPG

\- JPEG

\- PNG



Example Response:



{

&#x20; "success": true,

&#x20; "prediction": {

&#x20;   "plant\_name": "Tomato",

&#x20;   "disease\_name": "Late blight",

&#x20;   "confidence": 87.31,

&#x20;   "predicted\_class": "Tomato\_\_\_Late\_blight"

&#x20; }

}



\## 4. Response Fields



| Field | Description |

|-------|-------------|

| success | Request status |

| plant\_name | Identified plant |

| disease\_name | Predicted disease |

| confidence | Model confidence in percentage |

| predicted\_class | Original model class label |



\## 5. Error Responses



400 - Invalid image format



{

&#x20; "detail": "Invalid or corrupted image."

}



400 - Unsupported content type



{

&#x20; "detail": "Please upload a valid image file."

}



\## 6. Frontend Integration



Frontend should:



1\. Allow users to upload a plant leaf image.

2\. Send the image using multipart/form-data.

3\. Use the field name "file".

4\. Send a POST request to /api/predict.

5\. Display the prediction result.

6\. Display confidence as a percentage.



Important:

Do not manually set multipart Content-Type when using

browser FormData. Let the browser set the boundary.



\## 7. Important Notes



\- The ResNet-18 model is loaded once during backend startup.

\- The model uses 38 disease classes.

\- Confidence represents the model's softmax score.

\- Predictions are not guaranteed medical or agricultural diagnoses.

\- The frontend must handle unsuccessful API responses.



\## 8. Deployment



The frontend must use a configurable API base URL.



Local development:

http://127.0.0.1:8001



Production:

Replace with the deployed backend URL.




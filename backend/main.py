import os
import json
import numpy as np
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import tensorflow as tf
from typing import Optional

app = FastAPI(title="AI Disease Detection API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables
model = None
class_names = []
recommendations = {}

MODEL_PATH = "model/best_model.h5"
CLASS_NAMES_PATH = "class_names.json"
RECOMMENDATIONS_PATH = "recommendations.json"

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

def load_resources():
    """Load model and configuration files at startup"""
    global model, class_names, recommendations

    try:
        # Load model
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(f"Model file not found at {MODEL_PATH}")

        model = tf.keras.models.load_model(MODEL_PATH)
        print(f"✓ Model loaded successfully from {MODEL_PATH}")
        print(f"  Model input shape: {model.input_shape}")
        print(f"  Model output shape: {model.output_shape}")

        # Load class names
        if os.path.exists(CLASS_NAMES_PATH):
            with open(CLASS_NAMES_PATH, 'r') as f:
                class_data = json.load(f)
                if isinstance(class_data, dict):
                    class_names = list(class_data.values())
                else:
                    class_names = class_data
        else:
            print(f"⚠ Class names file not found at {CLASS_NAMES_PATH}")
            class_names = [f"Class {i}" for i in range(38)]

        print(f"✓ Loaded {len(class_names)} class names")

        # Load recommendations
        if os.path.exists(RECOMMENDATIONS_PATH):
            with open(RECOMMENDATIONS_PATH, 'r') as f:
                recommendations = json.load(f)
        else:
            print(f"⚠ Recommendations file not found at {RECOMMENDATIONS_PATH}")
            recommendations = {}

        print(f"✓ Loaded recommendations for {len(recommendations)} diseases")

    except Exception as e:
        print(f"✗ Error loading resources: {str(e)}")
        raise

@app.on_event("startup")
async def startup_event():
    """Load model and resources on startup"""
    load_resources()

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Disease Detection API Running",
        "status": "healthy",
        "model_loaded": model is not None,
        "num_classes": len(class_names)
    }

def allowed_file(filename: str) -> bool:
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def preprocess_image(image_data: bytes) -> np.ndarray:
    """
    Preprocess image for model prediction
    1. Convert to RGB
    2. Resize to 256x256
    3. Normalize by dividing by 255.0
    4. Expand dimensions for batch prediction
    """
    try:
        # Open image from bytes
        image = Image.open(io.BytesIO(image_data))

        # Convert to RGB (handles RGBA, grayscale, etc.)
        if image.mode != 'RGB':
            image = image.convert('RGB')

        # Resize to 256x256
        image = image.resize((256, 256), Image.Resampling.LANCZOS)

        # Convert to numpy array and normalize
        image_array = np.array(image, dtype=np.float32)
        image_array = image_array / 255.0

        # Expand dimensions for batch prediction
        image_array = np.expand_dims(image_array, axis=0)

        return image_array

    except Exception as e:
        raise ValueError(f"Failed to preprocess image: {str(e)}")

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Predict disease from uploaded image

    Returns:
    - disease: Name of detected disease
    - confidence: Confidence score (0-1)
    - confidence_percentage: Confidence as percentage
    - recommendation: Treatment recommendation
    """

    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    if not file:
        raise HTTPException(status_code=400, detail="No image provided")

    # Check file extension
    if not allowed_file(file.filename):
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"
        )

    try:
        # Read file
        file_content = await file.read()

        # Check file size
        if len(file_content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=400,
                detail=f"File too large. Maximum size: {MAX_FILE_SIZE / (1024*1024):.0f}MB"
            )

        # Preprocess image
        processed_image = preprocess_image(file_content)

        # Make prediction
        prediction = model.predict(processed_image, verbose=0)

        # Get class index and confidence
        class_index = int(np.argmax(prediction))
        confidence = float(np.max(prediction))

        # Get disease name
        if class_index < len(class_names):
            disease_name = class_names[class_index]
        else:
            disease_name = f"Unknown Disease (Class {class_index})"

        # Get recommendation
        recommendation = recommendations.get(
            disease_name,
            "Please consult with an agricultural expert for guidance."
        )

        # Get all predictions for reference
        top_predictions = []
        top_indices = np.argsort(prediction[0])[-5:][::-1]
        for idx in top_indices:
            idx = int(idx)
            if idx < len(class_names):
                top_predictions.append({
                    "disease": class_names[idx],
                    "confidence": float(prediction[0][idx])
                })

        return {
            "disease": disease_name,
            "confidence": round(confidence, 4),
            "confidence_percentage": round(confidence * 100, 2),
            "recommendation": recommendation,
            "top_predictions": top_predictions,
            "model_info": {
                "total_classes": len(class_names),
                "predicted_class_index": class_index
            }
        }

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.get("/classes")
async def get_classes():
    """Get list of all disease classes"""
    return {
        "total_classes": len(class_names),
        "classes": class_names
    }

@app.get("/recommendations")
async def get_recommendations():
    """Get all recommendations"""
    return recommendations

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

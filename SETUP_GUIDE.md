# 🌿 AI Disease Detection System - Complete Setup Guide

## Quick Start

### Prerequisites
- Python 3.8+ (for backend)
- Node.js 16+ and npm (for frontend)
- Git
- TensorFlow pre-trained model (`best_model.h5`)

---

## Backend Setup (FastAPI)

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Prepare the Model

Place your `best_model.h5` model file in the `backend/model/` directory:

```bash
backend/
├── model/
│   └── best_model.h5  # Place your model here
├── class_names.json
├── recommendations.json
├── main.py
└── requirements.txt
```

### 3. Run the Backend Server

```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

**Health Check:**
```bash
curl http://localhost:8000
```

Expected response:
```json
{
  "message": "Disease Detection API Running",
  "status": "healthy",
  "model_loaded": true,
  "num_classes": 38
}
```

### Available Backend Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/predict` | Make disease prediction |
| GET | `/classes` | Get all disease classes |
| GET | `/recommendations` | Get treatment recommendations |

---

## Frontend Setup (React + Vite)

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment (Optional)

Create `.env.local`:
```
VITE_API_URL=http://localhost:8000
```

Default is already set to `http://localhost:8000`

### 3. Run Development Server

```bash
cd frontend
npm run dev
```

The frontend will be available at: `http://localhost:5173`

### 4. Build for Production

```bash
cd frontend
npm run build
```

Output will be in `frontend/dist/`

---

## API Usage Examples

### 1. Health Check
```bash
curl http://localhost:8000
```

### 2. Make a Prediction
```bash
curl -X POST -F "file=@path/to/image.jpg" http://localhost:8000/predict
```

Example Response:
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.9847,
  "confidence_percentage": 98.47,
  "recommendation": "Apply fungicide containing copper. Remove infected leaves and fruit. Improve air circulation. Water at soil level only.",
  "top_predictions": [
    {
      "disease": "Tomato Late Blight",
      "confidence": 0.9847
    },
    {
      "disease": "Tomato Early Blight",
      "confidence": 0.0098
    }
  ],
  "model_info": {
    "total_classes": 38,
    "predicted_class_index": 21
  }
}
```

### 3. Get Disease Classes
```bash
curl http://localhost:8000/classes
```

### 4. Get Recommendations
```bash
curl http://localhost:8000/recommendations
```

---

## Project Structure

```
disease-detection/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── class_names.json        # Disease class names (38 classes)
│   ├── recommendations.json    # Treatment recommendations
│   └── model/
│       └── best_model.h5       # TensorFlow model (place here)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── App.jsx              # Main app component
    │   │   ├── ImageUploader.jsx    # Image upload with drag-drop
    │   │   ├── PredictionCard.jsx   # Display predictions
    │   │   ├── LoadingSpinner.jsx   # Loading indicator
    │   │   └── Toast.jsx            # Toast notifications
    │   ├── services/
    │   │   └── api.js               # Axios API client
    │   ├── index.css                # Tailwind styles
    │   └── main.jsx                 # React entry point
    ├── index.html                   # HTML template
    ├── package.json                 # Node dependencies
    ├── vite.config.js              # Vite configuration
    ├── tailwind.config.js          # Tailwind configuration
    ├── postcss.config.js           # PostCSS configuration
    └── .env.example                 # Environment variables template
```

---

## Features

### Frontend Features ✨

- ✅ **Image Upload** - Click or drag-and-drop
- ✅ **Image Preview** - See uploaded image before prediction
- ✅ **Real-time Prediction** - AI disease detection
- ✅ **Confidence Score** - Visual progress bar with percentage
- ✅ **Recommendations** - Treatment guidance for detected disease
- ✅ **Prediction History** - Last 10 predictions saved locally
- ✅ **Dark Mode** - Toggle between light and dark themes
- ✅ **Error Handling** - Toast notifications for errors
- ✅ **Responsive Design** - Works on mobile, tablet, desktop
- ✅ **API Health Check** - Shows connection status

### Backend Features 🔧

- ✅ **FastAPI** - Modern, fast Python web framework
- ✅ **CORS Enabled** - Works with frontend on different ports
- ✅ **Image Preprocessing** - Automatic RGB conversion and 256x256 resizing
- ✅ **Model Loading** - Loads on startup, cached in memory
- ✅ **Error Handling** - Validation for file size, type, and format
- ✅ **Top Predictions** - Returns top 5 predictions
- ✅ **Recommendations** - Database of treatment recommendations

---

## Supported Image Formats

- PNG
- JPG / JPEG
- GIF
- BMP
- Maximum file size: 10MB

---

## Disease Classes (38 Total)

### Apple (4 classes)
- Apple Scab
- Apple Black Rot
- Apple Cedar Rust
- Apple Healthy

### Blueberry (1 class)
- Blueberry Healthy

### Cherry (2 classes)
- Cherry Powdery Mildew
- Cherry Healthy

### Corn (4 classes)
- Corn Cercospora Leaf Spot
- Corn Common Rust
- Corn Northern Leaf Blight
- Corn Healthy

### Grape (4 classes)
- Grape Black Rot
- Grape Esca Black Measles
- Grape Leaf Blight Isariopsis Leaf Spot
- Grape Healthy

### Orange (1 class)
- Orange Haunglongbing Citrus Greening

### Peach (2 classes)
- Peach Bacterial Spot
- Peach Healthy

### Pepper (2 classes)
- Pepper Bell Bacterial Spot
- Pepper Bell Healthy

### Potato (3 classes)
- Potato Early Blight
- Potato Late Blight
- Potato Healthy

### Raspberry (1 class)
- Raspberry Healthy

### Soybean (2 classes)
- Soybean Frogeye Leaf Spot
- Soybean Healthy

### Squash (1 class)
- Squash Powdery Mildew

### Strawberry (2 classes)
- Strawberry Leaf Scorch
- Strawberry Healthy

### Tomato (11 classes)
- Tomato Bacterial Spot
- Tomato Early Blight
- Tomato Late Blight
- Tomato Leaf Mold
- Tomato Septoria Leaf Spot
- Tomato Spider Mites
- Tomato Target Spot
- Tomato Yellow Leaf Curl Virus
- Tomato Healthy

---

## Troubleshooting

### Issue: "Model not loaded" error

**Solution:** Ensure `best_model.h5` is placed in `backend/model/` directory

### Issue: CORS error in browser console

**Solution:** Backend CORS is enabled by default for:
- http://localhost:5173 (Vite dev server)
- http://localhost:3000 (Fallback)
- All origins with `*`

### Issue: "Connection refused" error

**Solution:** Ensure backend server is running:
```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Issue: Prediction takes too long

**Solution:** First prediction loads the model into memory. Subsequent predictions will be faster.

### Issue: Image not accepting

**Solution:** Ensure:
- Image format is PNG, JPG, GIF, or BMP
- File size is under 10MB
- Image is valid

---

## Development Commands

### Backend
```bash
# Run with auto-reload
python -m uvicorn main:app --reload --port 8000

# Run in production
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# Run with logs
python main.py
```

### Frontend
```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## Performance Tips

1. **GPU Acceleration** - If GPU available, TensorFlow will use it automatically
2. **Caching** - Model is loaded once and reused for all predictions
3. **Image Optimization** - Images are automatically resized to 256x256
4. **Production Mode** - Use `npm run build` for optimized frontend

---

## Next Steps

1. ✅ Setup completed
2. 🔄 Place your `best_model.h5` model in `backend/model/`
3. 🚀 Run backend: `python -m uvicorn main:app --reload`
4. 🚀 Run frontend: `npm run dev`
5. 🌐 Open http://localhost:5173 in your browser
6. 📷 Upload an image and get predictions!

---

## Support & Documentation

- **FastAPI Docs:** http://localhost:8000/docs (after running backend)
- **Vite Guide:** https://vitejs.dev/
- **React Documentation:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/

---

## License

This project is open source and available for educational purposes.

---

**Happy Disease Detection! 🚀**

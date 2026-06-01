# 🌿 AI Disease Detection System

A complete full-stack web application for AI-powered plant disease detection. Upload an image of a plant leaf and get instant disease identification with treatment recommendations.

![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18+-green)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-red)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.14+-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🎯 Features

### 🖼️ Image Upload
- **Click to Upload** - Select image files directly
- **Drag & Drop** - Drag image files into the drop zone
- **Preview** - See the uploaded image before prediction
- **Format Support** - PNG, JPG, GIF, BMP (max 10MB)

### 🤖 AI Prediction
- **Real-time Detection** - Instant disease identification
- **High Accuracy** - TensorFlow/Keras deep learning model
- **38 Disease Classes** - Comprehensive plant disease database
- **Confidence Score** - Visual progress bar showing prediction confidence

### 💡 Smart Recommendations
- **Treatment Guidance** - Custom recommendations for each disease
- **Best Practices** - Agricultural expert recommendations
- **Actionable Advice** - Step-by-step treatment instructions

### 📊 Additional Features
- **Prediction History** - View last 10 predictions
- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Error Handling** - Toast notifications for user feedback
- **API Health Check** - Connection status indicator
- **Top 5 Predictions** - Alternative disease probabilities

---

## 🏗️ Architecture

### Backend
```
FastAPI Application
├── Model Loading (Startup)
├── Image Preprocessing Pipeline
├── TensorFlow/Keras Prediction
├── Recommendation Engine
└── CORS-enabled REST API
```

### Frontend
```
React Application
├── Vite Build System
├── Component-based UI
├── Tailwind CSS Styling
├── Axios API Client
├── Dark Mode Support
└── Local Storage Persistence
```

---

## 📋 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Backend** | FastAPI | 0.104+ |
| **API Server** | Uvicorn | 0.24+ |
| **ML Framework** | TensorFlow | 2.14+ |
| **Image Processing** | Pillow | 10.1+ |
| **Frontend** | React | 18.2+ |
| **Build Tool** | Vite | 5.0+ |
| **Styling** | Tailwind CSS | 3.3+ |
| **HTTP Client** | Axios | 1.6+ |
| **Server** | Nginx | (Production) |

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git
- ~500MB disk space

### Windows Users
```bash
start.bat
```

### Mac/Linux Users
```bash
chmod +x start.sh
./start.sh
```

### Manual Setup

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

**Frontend (New Terminal):**
```bash
cd frontend
npm install
npm run dev
```

**Access Application:**
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📁 Project Structure

```
disease-detection/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── class_names.json        # 38 disease classes
│   ├── recommendations.json    # Treatment recommendations
│   ├── model/
│   │   └── best_model.h5       # TensorFlow model (place here)
│   └── Dockerfile              # Docker configuration
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx              # Main component
│   │   │   ├── ImageUploader.jsx    # Upload with drag-drop
│   │   │   ├── PredictionCard.jsx   # Results display
│   │   │   ├── LoadingSpinner.jsx   # Loading state
│   │   │   └── Toast.jsx            # Notifications
│   │   ├── services/
│   │   │   └── api.js               # Axios client
│   │   ├── index.css                # Tailwind styles
│   │   └── main.jsx                 # React entry
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .eslintrc.json
│   └── Dockerfile
│
├── SETUP_GUIDE.md          # Detailed setup instructions
├── DEPLOYMENT_GUIDE.md     # Production deployment
├── docker-compose.yml      # Docker Compose config
├── start.bat               # Windows startup script
├── start.sh                # Unix/Linux startup script
├── .gitignore              # Git ignore rules
└── README.md               # This file

```

---

## 🔧 API Endpoints

### Health Check
```bash
GET /
```
Returns API status and model information.

### Make Prediction
```bash
POST /predict
Content-Type: multipart/form-data

Body: file (image file)
```

Response:
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.9847,
  "confidence_percentage": 98.47,
  "recommendation": "Apply fungicide...",
  "top_predictions": [...],
  "model_info": {...}
}
```

### Get Disease Classes
```bash
GET /classes
```

### Get Recommendations
```bash
GET /recommendations
```

### API Documentation
```
http://localhost:8000/docs
```

---

## 🎨 Supported Diseases (38 Classes)

### By Plant Type

| Plant | Diseases | Total |
|-------|----------|-------|
| 🍎 Apple | Scab, Black Rot, Cedar Rust, Healthy | 4 |
| 🫐 Blueberry | Healthy | 1 |
| 🍒 Cherry | Powdery Mildew, Healthy | 2 |
| 🌽 Corn | Cercospora Leaf Spot, Common Rust, Northern Leaf Blight, Healthy | 4 |
| 🍇 Grape | Black Rot, Esca, Leaf Blight, Healthy | 4 |
| 🍊 Orange | Citrus Greening | 1 |
| 🍑 Peach | Bacterial Spot, Healthy | 2 |
| 🫑 Pepper | Bacterial Spot, Healthy | 2 |
| 🥔 Potato | Early Blight, Late Blight, Healthy | 3 |
| 🍓 Raspberry | Healthy | 1 |
| 🌾 Soybean | Frogeye Leaf Spot, Healthy | 2 |
| 🎃 Squash | Powdery Mildew | 1 |
| 🍓 Strawberry | Leaf Scorch, Healthy | 2 |
| 🍅 Tomato | Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Healthy | 11 |

---

## 💻 Development Commands

### Backend
```bash
# Development with auto-reload
python -m uvicorn main:app --reload --port 8000

# Production
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# With Gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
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

### Docker
```bash
# Build all images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## 🔒 Security Features

- ✅ CORS enabled for controlled origins
- ✅ File size validation (max 10MB)
- ✅ File type validation (image only)
- ✅ Input sanitization
- ✅ Error messages don't leak system info
- ✅ Rate limiting ready (implement for production)
- ✅ HTTPS support in production

---

## 📊 Model Details

| Parameter | Value |
|-----------|-------|
| Model Type | Convolutional Neural Network (CNN) |
| Input Shape | (256, 256, 3) |
| Output Classes | 38 |
| Image Preprocessing | RGB, Resize, Normalize (0-1) |
| Framework | TensorFlow/Keras |
| Model Format | H5 |

---

## 🚀 Deployment

### Quick Deployment

1. **Heroku** (Backend)
   ```bash
   cd backend
   git push heroku main
   ```

2. **Netlify** (Frontend)
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Docker**
   ```bash
   docker-compose up -d
   ```

4. **AWS / Google Cloud / Azure**
   See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 📖 Documentation

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Production deployment
- **API Documentation** - Available at `/docs` when backend is running

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🐛 Troubleshooting

### Model Not Loading
```
Error: Model file not found
Solution: Ensure best_model.h5 is in backend/model/
```

### CORS Error
```
Error: CORS policy blocked request
Solution: Ensure backend is running on port 8000
```

### Port Already in Use
```
Error: Address already in use
Solution: Kill process on port or use different port
```

### Installation Issues
```bash
# Clear pip cache
pip cache purge

# Reinstall requirements
pip install -r requirements.txt --force-reinstall
```

---

## 📞 Support

For issues and questions:
1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md) troubleshooting section
2. Review API documentation at `/docs`
3. Check backend logs for errors
4. Verify model file is in correct location

---

## 🌟 Highlights

✨ **Production-Ready Code**
- Error handling and validation
- Optimized performance
- Responsive design
- Dark mode support

🎯 **Easy to Use**
- Single-click deployment
- Startup scripts included
- Clear documentation
- Interactive API docs

🔧 **Developer Friendly**
- Clean code structure
- Modular components
- Well-commented
- ESLint configured

---

## 📈 Performance

- **Prediction Time**: ~500ms - 2s (first load)
- **Subsequent Predictions**: ~100-500ms
- **Frontend Bundle Size**: ~150KB (gzipped)
- **Model Size**: ~100-500MB (depending on model)

---

## 🎓 Learning Resources

- **React**: https://react.dev/
- **FastAPI**: https://fastapi.tiangolo.com/
- **TensorFlow**: https://www.tensorflow.org/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/

---

**Built with ❤️ for Plant Disease Detection**

⭐ If you find this project helpful, please consider giving it a star!

---

## Version History

### v1.0.0 (2024)
- Initial release
- 38 disease classes
- Full-stack application
- Deployment ready

---

Last Updated: 2024

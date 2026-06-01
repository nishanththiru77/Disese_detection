# 📦 Complete Installation & Getting Started Guide

## Project Overview

This is a **production-ready full-stack AI Disease Detection Application** with:
- 🐍 **FastAPI backend** for model serving and predictions
- ⚛️ **React frontend** with modern UI and dark mode
- 🤖 **TensorFlow model** for disease classification (38 diseases)
- 📱 **Responsive design** for mobile, tablet, and desktop
- 🐳 **Docker support** for easy deployment
- 📚 **Complete documentation** and guides

---

## 📋 Prerequisites

### Required
- **Python 3.8+** - Download from https://www.python.org/
- **Node.js 16+** - Download from https://nodejs.org/
- **Git** (optional) - For version control
- **TensorFlow Model** - Your `best_model.h5` file

### Recommended
- **Visual Studio Code** - For code editing
- **Postman** - For API testing
- **Docker** - For containerization

### Minimum Specs
- **CPU**: Dual-core processor
- **RAM**: 4GB (8GB recommended)
- **Disk**: 2GB free space
- **GPU**: Optional but recommended for faster predictions

---

## 🚀 Installation Steps

### Step 1: Prepare the Model

1. **Locate your model file**: `best_model.h5`
2. **Create the directory**: 
   ```bash
   backend/model/
   ```
3. **Place the model**:
   ```
   backend/
   └── model/
       └── best_model.h5  ← Copy your file here
   ```

### Step 2: Backend Setup (Python)

#### On Windows:

1. **Open Command Prompt** and navigate to project:
   ```bash
   cd path/to/disease-detection
   cd backend
   ```

2. **Create virtual environment** (recommended):
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Verify installation**:
   ```bash
   python -c "import tensorflow; print(tensorflow.__version__)"
   ```

#### On Mac/Linux:

1. **Open Terminal** and navigate to project:
   ```bash
   cd path/to/disease-detection
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Step 3: Frontend Setup (Node.js)

1. **Navigate to frontend**:
   ```bash
   cd ../frontend
   ```

2. **Install dependencies** (takes 2-5 minutes):
   ```bash
   npm install
   ```

3. **Verify installation**:
   ```bash
   npm list react
   ```

---

## ▶️ Running the Application

### Option 1: Automated Scripts (Recommended)

#### Windows:
```bash
# From project root
start.bat
```

#### Mac/Linux:
```bash
# From project root
chmod +x start.sh
./start.sh
```

### Option 2: Manual Start (Two Terminals)

**Terminal 1 - Start Backend:**
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

Expected output:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
✓ Model loaded successfully
✓ Loaded 38 class names
✓ Loaded recommendations for 38 diseases
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Option 3: Docker (Requires Docker Desktop)

```bash
# Build and start all services
docker-compose up -d

# Check logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## 🌐 Accessing the Application

After starting, access these URLs:

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Upload images and see predictions |
| **Backend API** | http://localhost:8000 | REST API endpoint |
| **API Documentation** | http://localhost:8000/docs | Interactive API docs (Swagger) |
| **ReDoc** | http://localhost:8000/redoc | Alternative API documentation |

---

## 🧪 Testing the Application

### 1. Health Check
```bash
# Test backend is running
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

### 2. Test in Browser

1. **Open** http://localhost:5173
2. **Click** "Click to upload or drag and drop"
3. **Select** an image of a plant leaf
4. **Click** "🔍 Predict Disease"
5. **View** the prediction result

### 3. Test via API (Using curl)

```bash
# Make a prediction with an image file
curl -X POST -F "file=@path/to/leaf-image.jpg" \
  http://localhost:8000/predict
```

Example response:
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.9847,
  "confidence_percentage": 98.47,
  "recommendation": "Apply fungicide containing copper..."
}
```

---

## 🎨 Using the Application

### Upload Image
1. Click upload area or drag-drop an image
2. Supported formats: PNG, JPG, GIF, BMP
3. Maximum file size: 10MB

### View Results
- **Disease Name** - Detected disease/condition
- **Confidence Score** - 0-100% with visual bar
- **Treatment Recommendation** - Specific guidance
- **Alternative Predictions** - Top 5 most likely diseases

### Dark Mode
- **Toggle** button in top-right corner
- **Preference saved** in browser

### Prediction History
- Last 10 predictions shown at bottom
- Click to review previous predictions
- "Clear All" button to reset

---

## 📝 Configuration

### Backend Environment Variables

Create `backend/.env` (optional):
```env
API_HOST=0.0.0.0
API_PORT=8000
LOG_LEVEL=INFO
```

### Frontend Environment Variables

Create `frontend/.env.local` (optional):
```env
VITE_API_URL=http://localhost:8000
```

---

## 🐛 Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'tensorflow'"

**Solution:**
```bash
# Make sure you're in backend directory
cd backend

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Issue: "npm ERR! code EACCES"

**Solution:**
```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Or use sudo (not recommended)
# sudo npm install
```

### Issue: "Address already in use" (Port 8000 or 5173)

**Solution:**

Windows:
```bash
# Find process on port 8000
netstat -ano | findstr :8000

# Kill process (replace PID with actual process ID)
taskkill /PID PID_NUMBER /F
```

Mac/Linux:
```bash
# Find process
lsof -i :8000

# Kill process (replace PID)
kill -9 PID_NUMBER
```

### Issue: "Model file not found"

**Solution:**
```bash
# Ensure the directory exists
mkdir backend/model

# Copy your model
# Windows:
copy best_model.h5 backend\model\

# Mac/Linux:
cp best_model.h5 backend/model/

# Verify
ls backend/model/best_model.h5
```

### Issue: "CORS error in browser console"

**Solution:**
- Verify backend is running on `http://localhost:8000`
- Verify frontend is running on `http://localhost:5173`
- Check browser console for exact error message

### Issue: "Prediction takes very long on first try"

**Solution:**
- This is normal! First prediction loads the model into memory
- Subsequent predictions will be 5-10x faster
- GPU acceleration will be used if available

---

## 📚 Project Structure Explained

```
disease-detection/
│
├── backend/                    # FastAPI Python backend
│   ├── main.py                # FastAPI app with endpoints
│   ├── requirements.txt       # Python dependencies list
│   ├── class_names.json       # 38 disease class names
│   ├── recommendations.json   # Treatment recommendations
│   ├── model/
│   │   └── best_model.h5      # Your TensorFlow model
│   ├── Dockerfile             # Docker image definition
│   └── .env.example           # Environment template
│
├── frontend/                   # React Vite frontend
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── components/        # UI components
│   │   │   ├── ImageUploader.jsx
│   │   │   ├── PredictionCard.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── Toast.jsx
│   │   ├── services/
│   │   │   └── api.js         # Axios HTTP client
│   │   ├── index.css          # Global Tailwind styles
│   │   └── main.jsx           # React entry point
│   ├── index.html             # HTML template
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite build config
│   ├── tailwind.config.js     # Tailwind config
│   ├── postcss.config.js      # PostCSS config
│   ├── Dockerfile             # Docker image
│   └── .env.example           # Environment template
│
├── Documentation
│   ├── README.md              # Main readme
│   ├── SETUP_GUIDE.md         # Detailed setup
│   ├── DEPLOYMENT_GUIDE.md    # Production deployment
│   └── QUICK_REFERENCE.md     # Quick commands
│
├── Deployment
│   ├── docker-compose.yml     # Docker orchestration
│   ├── nginx.conf             # Production nginx config
│   ├── start.bat              # Windows startup script
│   ├── start.sh               # Unix startup script
│   └── .gitignore             # Git ignore rules
```

---

## 🎯 Common Tasks

### Change API Port
Edit `backend/main.py` line:
```python
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=9000)  # Change 8000 to 9000
```

### Change Frontend Port
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3000,  // Change from 5173
}
```

### Add New Disease Class
1. Update `backend/class_names.json`
2. Add recommendation to `backend/recommendations.json`
3. Retrain/update your model file

### Customize Styling
1. Edit `frontend/tailwind.config.js` for theme
2. Edit `frontend/src/index.css` for global styles
3. Edit components for component-specific styles

---

## 🚀 Next Steps

### 1. Verify Everything Works
- [ ] Backend starts without errors
- [ ] Frontend loads in browser
- [ ] Can upload image
- [ ] Get predictions
- [ ] See recommendations

### 2. Customize (Optional)
- [ ] Update disease classes and recommendations
- [ ] Customize colors and styling
- [ ] Add your branding
- [ ] Add more features

### 3. Deploy to Production (See DEPLOYMENT_GUIDE.md)
- [ ] Docker deployment
- [ ] Cloud platform deployment (Heroku, AWS, etc)
- [ ] Setup SSL/HTTPS
- [ ] Configure domain

---

## 📞 Getting Help

### Check Documentation
1. **README.md** - Overview and features
2. **SETUP_GUIDE.md** - Detailed setup
3. **DEPLOYMENT_GUIDE.md** - Production deployment
4. **QUICK_REFERENCE.md** - Commands at a glance

### Debug Tips
1. **Check logs** - Look for error messages in terminal
2. **API docs** - Visit http://localhost:8000/docs
3. **Browser console** - Check for JavaScript errors (F12)
4. **Test manually** - Use curl to test API endpoints

### Common Resources
- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **TensorFlow**: https://www.tensorflow.org/
- **Tailwind CSS**: https://tailwindcss.com/

---

## ✅ Installation Checklist

Before considering setup complete:

- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] Model file placed in `backend/model/best_model.h5`
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend starts without errors
- [ ] Frontend builds successfully
- [ ] Can access http://localhost:5173
- [ ] API responds at http://localhost:8000
- [ ] Can upload image and get prediction
- [ ] Dark mode works
- [ ] History saves predictions
- [ ] No console errors

---

## 🎉 Success!

If you can:
1. ✅ Upload an image
2. ✅ See a prediction result
3. ✅ View treatment recommendation
4. ✅ Toggle dark mode
5. ✅ See prediction in history

**You're all set! 🚀**

---

## 📖 What to Read Next

1. **QUICK_REFERENCE.md** - For command reference
2. **SETUP_GUIDE.md** - For detailed setup info
3. **DEPLOYMENT_GUIDE.md** - When ready to deploy
4. **README.md** - For feature overview

---

**Happy Disease Detection! 🌿**

Last Updated: 2024

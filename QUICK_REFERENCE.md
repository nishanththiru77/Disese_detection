# 🚀 Quick Reference Guide

## First Time Setup

### Windows
```bash
start.bat
```

### Mac/Linux
```bash
chmod +x start.sh
./start.sh
```

### Manual Setup (All Platforms)

**Terminal 1 - Backend:**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Access Points

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |
| Interactive API | http://localhost:8000/redoc |

---

## Commands at a Glance

### Backend Commands
```bash
# Install dependencies
pip install -r requirements.txt

# Development
python -m uvicorn main:app --reload --port 8000

# Production
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# With Gunicorn (production)
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

### Frontend Commands
```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Docker Commands
```bash
# Build all services
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild and start
docker-compose up -d --build
```

---

## Important Files

### Backend
- `main.py` - FastAPI application with model loading and prediction endpoint
- `requirements.txt` - Python dependencies
- `class_names.json` - 38 disease classes
- `recommendations.json` - Treatment recommendations
- `model/best_model.h5` - Your TensorFlow model (place here)

### Frontend
- `App.jsx` - Main React component with all features
- `components/ImageUploader.jsx` - File upload with drag-drop
- `components/PredictionCard.jsx` - Results display
- `services/api.js` - Axios API client
- `index.css` - Tailwind CSS styles

---

## Troubleshooting Quick Fixes

### Problem: "Model not found"
```
✓ Solution: Copy best_model.h5 to backend/model/ folder
```

### Problem: "Port 8000 already in use"
```
✓ Solution: Kill process on port 8000 or use different port
# Windows: netstat -ano | findstr :8000
# Mac/Linux: lsof -i :8000
```

### Problem: "CORS error in browser"
```
✓ Solution: Ensure backend is running on http://localhost:8000
✓ Frontend must be on http://localhost:5173
```

### Problem: "Module not found (Python)"
```
✓ Solution: pip install -r requirements.txt
✓ Ensure you're in the backend directory
```

### Problem: "Module not found (Node)"
```
✓ Solution: npm install
✓ Ensure you're in the frontend directory
```

### Problem: "npm ERR! code EACCES"
```
✓ Solution: sudo chown -R $USER ~/.npm
✓ Or: npm install --no-save
```

---

## API Usage Examples

### Predict Disease
```bash
curl -X POST -F "file=@leaf.jpg" http://localhost:8000/predict
```

### Check Health
```bash
curl http://localhost:8000
```

### Get All Classes
```bash
curl http://localhost:8000/classes
```

### Get Recommendations
```bash
curl http://localhost:8000/recommendations
```

---

## Performance Tips

1. **First Run** - Model loads into memory (takes 5-10 seconds)
2. **Subsequent Runs** - Much faster (500ms - 2s)
3. **Batch Processing** - Can handle multiple concurrent requests
4. **Image Size** - Automatically resized, use quality images

---

## Features Reference

### Upload
- ✅ Click to select
- ✅ Drag and drop
- ✅ Image preview
- ✅ Max 10MB file size

### Prediction
- ✅ Real-time detection
- ✅ Confidence score (0-100%)
- ✅ Visual progress bar
- ✅ Top 5 alternatives

### Recommendations
- ✅ Disease-specific treatment
- ✅ Step-by-step guidance
- ✅ Best practices
- ✅ Expert recommendations

### Additional
- ✅ Prediction history (last 10)
- ✅ Dark mode toggle
- ✅ Error notifications
- ✅ Mobile responsive

---

## File Structure at a Glance

```
disease-detection/
├── backend/
│   ├── main.py                 ← FastAPI app
│   ├── requirements.txt        ← Dependencies
│   ├── class_names.json        ← Disease classes
│   ├── recommendations.json    ← Treatments
│   ├── model/best_model.h5     ← Your model here!
│   ├── Dockerfile              ← Docker config
│   └── .env.example            ← Environment template
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            ← Main component
│   │   ├── components/        ← UI components
│   │   ├── services/api.js    ← API client
│   │   └── index.css          ← Styles
│   ├── package.json           ← Dependencies
│   ├── vite.config.js         ← Build config
│   ├── Dockerfile             ← Docker config
│   └── .env.example           ← Environment template
│
├── README.md                   ← Main documentation
├── SETUP_GUIDE.md             ← Detailed setup
├── DEPLOYMENT_GUIDE.md        ← Production deployment
├── docker-compose.yml         ← Docker orchestration
├── start.bat                  ← Windows startup
├── start.sh                   ← Unix startup
└── .gitignore                 ← Git ignore rules
```

---

## Environment Variables

### Backend (.env or .env.local)
```env
API_HOST=0.0.0.0
API_PORT=8000
MODEL_PATH=model/best_model.h5
MAX_FILE_SIZE=10485760
LOG_LEVEL=INFO
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:8000
```

---

## Deployment Checklist

- [ ] Model file placed in `backend/model/best_model.h5`
- [ ] Environment variables configured
- [ ] Dependencies installed (pip, npm)
- [ ] Backend starts without errors
- [ ] Frontend builds successfully
- [ ] Can upload image and get prediction
- [ ] Dark mode works
- [ ] Responsive on mobile
- [ ] No console errors

---

## Key Technologies

- **Backend Framework**: FastAPI (Python web framework)
- **ML Framework**: TensorFlow/Keras (Deep learning)
- **Frontend Framework**: React (UI library)
- **Build Tool**: Vite (Fast build tool)
- **Styling**: Tailwind CSS (Utility CSS framework)
- **HTTP Client**: Axios (Promise-based HTTP client)
- **Server**: Nginx (Reverse proxy)
- **Containerization**: Docker & Docker Compose

---

## Port Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend Dev | 5173 | http://localhost:5173 |
| Backend API | 8000 | http://localhost:8000 |
| Frontend Prod | 80 | http://localhost |
| HTTPS | 443 | https://yourdomain.com |

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Model not loading | Check `backend/model/best_model.h5` exists |
| CORS error | Ensure backend on 8000, frontend on 5173 |
| Port in use | Change port or kill existing process |
| npm install fails | Clear npm cache: `npm cache clean --force` |
| Python import error | Install dependencies: `pip install -r requirements.txt` |
| Build fails | Delete `node_modules` and `package-lock.json`, then `npm install` |

---

## Support Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Guide**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **TensorFlow**: https://www.tensorflow.org/
- **Vite Guide**: https://vitejs.dev/

---

## Next Steps

1. ✅ Extract project files
2. ✅ Place `best_model.h5` in `backend/model/`
3. ✅ Run `start.bat` or `start.sh`
4. 🔄 Wait for both servers to start
5. 🌐 Open http://localhost:5173
6. 📷 Upload an image and test!

---

**Happy Predicting! 🌿**

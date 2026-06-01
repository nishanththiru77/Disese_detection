# 🚀 Deployment Guide - AI Disease Detection System

## Table of Contents
1. [Local Deployment](#local-deployment)
2. [Docker Deployment](#docker-deployment)
3. [Cloud Deployment (Heroku)](#cloud-deployment-heroku)
4. [AWS Deployment](#aws-deployment)
5. [Production Checklist](#production-checklist)

---

## Local Deployment

### Prerequisites
- Python 3.8+
- Node.js 16+
- Port 8000 and 5173 available

### Steps

1. **Install Dependencies**
   ```bash
   # Backend
   cd backend
   pip install -r requirements.txt
   
   # Frontend
   cd ../frontend
   npm install
   ```

2. **Place Model**
   ```bash
   cp best_model.h5 backend/model/
   ```

3. **Start Backend**
   ```bash
   cd backend
   python -m uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
   ```

4. **Start Frontend (New Terminal)**
   ```bash
   cd frontend
   npm run build
   npm run preview
   ```

5. **Access Application**
   - Frontend: http://localhost:4173
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

---

## Docker Deployment

### Backend Docker Setup

Create `backend/Dockerfile`:

```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY main.py .
COPY class_names.json .
COPY recommendations.json .
COPY model/ model/

# Expose port
EXPOSE 8000

# Run application
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Docker Setup

Create `frontend/Dockerfile`:

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose Setup

Create `docker-compose.yml` in root directory:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - PYTHONUNBUFFERED=1
    volumes:
      - ./backend/model:/app/model
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - /etc/letsencrypt:/etc/letsencrypt:ro
    depends_on:
      - frontend
    restart: unless-stopped
```

### Run with Docker Compose

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## Cloud Deployment (Heroku)

### Prerequisites
- Heroku CLI installed
- Git repository
- Heroku account

### Backend Deployment

1. **Create Heroku App**
   ```bash
   heroku create disease-detection-api
   ```

2. **Create Procfile** (`backend/Procfile`):
   ```
   web: python -m uvicorn main:app --host 0.0.0.0 --port $PORT
   ```

3. **Deploy**
   ```bash
   cd backend
   git push heroku main
   ```

4. **Verify**
   ```bash
   heroku open
   heroku logs --tail
   ```

### Frontend Deployment

1. **Build Static Files**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify** (Recommended)
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

   Or use GitHub Actions for auto-deployment.

3. **Update API URL**
   ```bash
   # Set environment variable
   VITE_API_URL=https://disease-detection-api.herokuapp.com
   ```

---

## AWS Deployment

### Backend (EC2 + RDS)

1. **Create EC2 Instance**
   - AMI: Ubuntu 22.04 LTS
   - Instance Type: t2.micro or larger
   - Security Group: Allow ports 80, 443, 8000

2. **Connect & Setup**
   ```bash
   ssh -i key.pem ubuntu@your-instance-ip
   
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Python
   sudo apt install python3-pip python3-venv -y
   
   # Clone repository
   git clone your-repo-url
   cd disease-detection/backend
   
   # Create virtual environment
   python3 -m venv venv
   source venv/bin/activate
   
   # Install dependencies
   pip install -r requirements.txt
   ```

3. **Setup Gunicorn + Nginx**
   ```bash
   pip install gunicorn
   
   # Create systemd service file
   sudo nano /etc/systemd/system/disease-api.service
   ```

   Service file content:
   ```ini
   [Unit]
   Description=Disease Detection API
   After=network.target
   
   [Service]
   User=ubuntu
   WorkingDirectory=/home/ubuntu/disease-detection/backend
   ExecStart=/home/ubuntu/disease-detection/backend/venv/bin/gunicorn \
             --workers 4 \
             --bind 0.0.0.0:8000 \
             main:app
   Restart=always
   
   [Install]
   WantedBy=multi-user.target
   ```

   Enable service:
   ```bash
   sudo systemctl enable disease-api
   sudo systemctl start disease-api
   ```

4. **Configure Nginx**
   ```bash
   sudo apt install nginx -y
   sudo nano /etc/nginx/sites-available/disease-api
   ```

   Nginx configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
   
       location / {
           proxy_pass http://127.0.0.1:8000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/disease-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### Frontend (CloudFront + S3)

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://disease-detection-frontend
   
   # Upload built files
   aws s3 sync frontend/dist/ s3://disease-detection-frontend
   ```

2. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Default Root Object: index.html
   - Viewer Protocol Policy: Redirect HTTP to HTTPS

3. **Configure SSL/TLS Certificate**
   - Use AWS Certificate Manager
   - Request certificate for your domain

---

## Production Checklist

### Backend
- [ ] Model file placed in `backend/model/`
- [ ] Environment variables configured
- [ ] CORS settings appropriate for production
- [ ] Error logging enabled
- [ ] Database backups configured (if using DB)
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SSL/TLS certificate installed
- [ ] Monitoring and alerting setup
- [ ] Health check endpoint configured

### Frontend
- [ ] Build optimized for production (`npm run build`)
- [ ] Environment variables set correctly
- [ ] API URL points to production backend
- [ ] Error tracking configured
- [ ] Performance metrics monitored
- [ ] Analytics configured
- [ ] SEO metadata optimized
- [ ] Service worker for offline support (optional)

### Deployment
- [ ] Database backups automated
- [ ] Log aggregation setup
- [ ] Monitoring dashboards created
- [ ] Alerting rules configured
- [ ] Load balancing configured
- [ ] Auto-scaling enabled
- [ ] Disaster recovery plan documented
- [ ] Security scan completed
- [ ] Performance testing done

---

## Environment Variables

### Backend (.env)
```env
# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
API_WORKERS=4

# Model Configuration
MODEL_PATH=model/best_model.h5
MAX_FILE_SIZE=10485760

# CORS
CORS_ORIGINS=["https://yourdomain.com"]

# Logging
LOG_LEVEL=INFO
```

### Frontend (.env.production)
```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_ENV=production
```

---

## Monitoring & Logging

### Backend Monitoring

```python
# Add to main.py for production logging
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('api.log'),
        logging.StreamHandler()
    ]
)
```

### Frontend Monitoring

Use error tracking service like Sentry:

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

---

## Performance Optimization

### Backend
```python
# Enable compression
from fastapi.middleware.gzip import GZIPMiddleware
app.add_middleware(GZIPMiddleware, minimum_size=1000)

# Add caching headers
from fastapi.middleware.trustedhost import TrustedHostMiddleware
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["yourdomain.com"])
```

### Frontend
- Enable Gzip compression
- Minify CSS/JS
- Optimize images
- Use CDN
- Enable HTTP caching

---

## Scaling Strategy

1. **Horizontal Scaling**
   - Load balancer (nginx, HAProxy)
   - Multiple backend instances
   - Database replication

2. **Vertical Scaling**
   - Larger instance type
   - More resources allocated
   - GPU acceleration for model

3. **Caching**
   - Redis for session data
   - CloudFront for static files
   - Browser caching headers

---

## Backup & Recovery

1. **Database Backups**
   - Daily automated backups
   - 30-day retention
   - Test restore procedures

2. **Model Backups**
   - Version control models
   - Store in S3 or similar
   - Document model versions

3. **Configuration Backups**
   - Git version control
   - Infrastructure as Code (IaC)

---

## Security in Production

- [ ] Enable HTTPS/SSL
- [ ] Set strong passwords
- [ ] Use environment variables for secrets
- [ ] Enable CORS properly
- [ ] Validate all inputs
- [ ] Rate limiting on endpoints
- [ ] SQL injection prevention (if using DB)
- [ ] XSS protection headers
- [ ] CSRF tokens
- [ ] Regular security audits

---

## Support

For deployment issues:
1. Check logs: `docker-compose logs backend`
2. Verify model file exists
3. Check port availability
4. Review environment variables
5. Test API with curl/Postman

---

**Happy Deploying! 🚀**

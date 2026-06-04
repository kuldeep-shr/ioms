# Deployment Guide

## 1. Push to GitHub
```bash
git init && git add . && git commit -m "IOMS"
git remote add origin <your-repo>; git push -u origin main
```

## 2. Backend + DB on Render
- New → Blueprint → point to repo (uses `render.yaml`), OR:
- New → PostgreSQL (free) → copy Internal Database URL
- New → Web Service → root `backend/`, runtime Docker
- Env vars: `DATABASE_URL` (from DB), `CORS_ORIGINS=https://<your-vercel-app>.vercel.app`
- Live API: `https://<service>.onrender.com/docs`

## 3. Docker Hub (backend image)
```bash
cd backend
docker build -t <user>/ioms-backend:latest .
docker push <user>/ioms-backend:latest
```

## 4. Frontend on Vercel
- Import repo → root `frontend/`
- Framework: Vite. Build `npm run build`, output `dist`
- Env var: `VITE_API_URL=https://<service>.onrender.com`
- Redeploy → live URL

## Note
Render free tier sleeps after inactivity; first request may take ~30s to wake.

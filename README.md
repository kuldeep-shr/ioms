# Inventory & Order Management System

Full-stack IOMS: FastAPI + PostgreSQL backend, React (Vite) frontend, fully Dockerized.

## Stack
- **Backend:** FastAPI, SQLAlchemy, Pydantic, PostgreSQL
- **Frontend:** React + Vite + Tailwind
- **Infra:** Docker, Docker Compose

## Quick Start (local)
```bash
cp .env.example .env
docker compose up --build
```
- Frontend: http://localhost:5173
- Backend docs: http://localhost:8000/docs

## Deployment
- Backend + DB → Render (see `render.yaml`)
- Frontend → Vercel (set `VITE_API_URL` to your Render backend URL)

## Submission
- GitHub: <repo-url>
- Docker Hub: <image-url>
- Frontend live: <vercel-url>
- Backend live: <render-url>/docs

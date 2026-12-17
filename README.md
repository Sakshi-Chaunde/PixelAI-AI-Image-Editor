# PixelAI – AI-Powered Image Editor Platform

**PixelAI** is an AI-powered image editing SaaS platform that allows users to upload, edit, enhance, resize, compress, convert, and download images using AI-powered and standard image processing tools.

## Technology Stack

- **Frontend:** React.js (Vite), Tailwind CSS, React Router DOM, Axios, React Icons
- **Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose
- **Authentication:** JWT, bcryptjs, Google OAuth 2.0
- **Image Processing:** Cloudinary, ClearBackdrop API
- **Payments:** Razorpay
- **Deployment:** Vercel (Frontend), Render (Backend)

## Project Architecture

```text
pixelAI - AI Image Editor/
├── design/                 # Google Stitch UI/UX reference designs
├── documentation/          # Additional project documentation
├── frontend/               # React + Vite + Tailwind CSS client
├── backend/                # Node.js + Express + Mongoose API server
├── PRD.md                  # Product Requirements Document
├── IMPLEMENTATION_PLAN.md  # Phased implementation roadmap
└── README.md
```

## Setup & Installation

### 1. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Add your MONGODB_URI and CLIENT_URL to backend/.env
npm run dev
```

## Environment Variables

### `frontend/.env`
- `VITE_API_URL=http://localhost:8000/api`

### `backend/.env`
- `PORT=8000`
- `NODE_ENV=development`
- `MONGODB_URI=<your_mongodb_atlas_connection_string>`
- `CLIENT_URL=http://localhost:5173`

## Development Commands

- **Frontend:** `npm run dev`, `npm run build`, `npm run preview`
- **Backend:** `npm run dev` (nodemon), `npm start` (node)

## Current Development Phase

- **Phase 11: Final Testing, Security Audit & Production Optimization** (Completed locally — Helmet security headers, `trust proxy`, `vercel.json` SPA rewrites, React `lazy()` code splitting, and production build verified. Phase 10 Razorpay is intentionally skipped. Ready for Render & Vercel deployment.)

# PixelAI – Implementation Plan

**Version:** 1.0  
**Status:** Ready for Phase 1  
**Source of Truth:** `PRD.md` & `design/` (Google Stitch Exports)

---

## 1. Project Overview

**PixelAI** is an AI-powered image editing SaaS platform enabling users to upload, edit, enhance, resize, compress, convert, and download images. It features email/password and Google OAuth authentication, Cloudinary cloud storage, ClearBackdrop AI background removal, a credit-based usage ledger, and Razorpay payment integration.

---

## 2. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, React Router DOM, Axios, Context API, React Icons |
| **Backend** | Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, `bcryptjs`, `multer`, `express-rate-limit` |
| **Authentication** | JWT (Bearer / HttpOnly Cookie), Google OAuth 2.0, Protected Routes |
| **Image Processing** | Cloudinary (Storage, CDN, Resize, Compress, Filters, Format Conversion), ClearBackdrop API (AI Background Removal) |
| **Payments** | Razorpay (Orders, Checkout, HMAC-SHA256 Signature & Webhook Verification) |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database) |

---

## 3. Existing Resource Analysis

### Inspected Workspace Resources
- **`PRD.md`**: Complete product requirements, 21 core features, credit rules (20 free credits; Remove BG = 5, others = 1; Starter ₹99/100, Pro ₹299/350, Business ₹699/1000), 4 MongoDB schemas, 16 API endpoints, 14 frontend routes, security, and roadmap.
- **`design/`**:
  - `design/assets/pixelai_design_system.md`: Dark-first studio palette (`#09090F`, `#10101A`, `#141421`, `#8B5CF6`, `#6366F1`, `#F8FAFC`, `#94A3B8`).
  - `design/landing-page/code.html`: Landing page reference.
  - `design/dashboard/code.html`: Dashboard reference.
  - `design/image-editor/code.html`: AI Image Editor reference.
- **Missing Resources / Gaps Identified**:
  - No `frontend/` or `backend/` source code exists yet (greenfield implementation).
  - Stitch designs for `authentication/`, `background-remover/`, `image-resizer/`, `image-compressor/`, `filters/`, `converter/`, `projects/`, `pricing/`, and `settings/` are not present in `design/` and must be built using the tokens and layout patterns from `pixelai_design_system.md`, `dashboard/code.html`, and `image-editor/code.html`.

---

## 4. Folder Structure

```text
pixelAI - AI Image Editor/
├── PRD.md
├── IMPLEMENTATION_PLAN.md
├── design/                         # Google Stitch reference designs (read-only)
├── documentation/                  # Additional architecture/API notes (optional)
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/                 # Static images, icons, fonts
│   │   ├── components/             # Reusable UI (Navbar, Sidebar, UploadZone, BeforeAfterSlider, etc.)
│   │   ├── context/                # AuthContext, CreditContext, ToastContext
│   │   ├── hooks/                  # Custom hooks (useAuth, useCredits, useUpload)
│   │   ├── layouts/                # MainLayout, DashboardLayout, AuthLayout
│   │   ├── pages/                  # All 14 route pages
│   │   ├── routes/                 # AppRoutes, ProtectedRoute, GuestRoute
│   │   ├── services/               # Axios instance & API modules (authApi, imageApi, projectApi, paymentApi)
│   │   └── utils/                  # Formatters, validators, constants
│   ├── .env.example
│   ├── package.json
│   └── tailwind.config.js
└── backend/
    ├── config/                     # db.js, cloudinary.js, razorpay.js, credits.js
    ├── controllers/                # authController, imageController, projectController, creditController, paymentController
    ├── middleware/                 # authMiddleware, uploadMiddleware, rateLimiter, errorHandler
    ├── models/                     # User.js, Project.js, Transaction.js, CreditHistory.js
    ├── routes/                     # authRoutes, imageRoutes, projectRoutes, creditRoutes, paymentRoutes
    ├── services/                   # clearBackdropService, cloudinaryService, creditService, paymentService
    ├── utils/                      # ApiError, asyncHandler, cryptoHelpers
    ├── .env.example
    ├── package.json
    └── server.js
```

---

## 5. System Architecture

- **Frontend (SPA)**: React + Vite communicates with the Express REST API via centralized Axios services with JWT interceptors. Global state is managed via `AuthContext` and `CreditContext`.
- **Backend (REST API)**: Express server organized into Routes → Middleware → Controllers → Services → Models.
- **External Integrations**:
  - **MongoDB Atlas**: Primary data store with atomic `$inc` credit updates.
  - **Cloudinary**: Stores original and processed images; performs resize, compress, filter, and format conversion.
  - **ClearBackdrop API**: Performs AI background removal; output is uploaded to Cloudinary.
  - **Google OAuth 2.0**: Verifies Google ID tokens on `/api/auth/google`.
  - **Razorpay**: Handles order creation, checkout, signature verification, and idempotent webhook fulfillment.

---

## 6. Development Phases

1. **Phase 1: Project Initialization** – Setup React+Vite, Tailwind CSS, Node+Express, MongoDB Atlas, `.env`, Git.
2. **Phase 2: Design Integration** – Configure `pixelai_design_system.md` tokens, layouts, Navbar, Sidebar, and routing.
3. **Phase 3: Landing Page** – Convert `design/landing-page/code.html` into responsive React components.
4. **Phase 4: Authentication** – Signup, Login, Google OAuth, JWT, `bcryptjs`, Protected Routes, Logout.
5. **Phase 5: Dashboard** – Convert `design/dashboard/code.html`, credit balance, stats, recent projects.
6. **Phase 6: Image Upload System** – Drag-and-drop upload, MIME/size validation, preview, Cloudinary upload.
7. **Phase 7: AI Image Processing** – ClearBackdrop BG Remover, Resizer, Compressor, Filters, Converter, Before/After slider, Download.
8. **Phase 8: Projects Management** – Save, list, filter, rename, delete, and download projects.
9. **Phase 9: Credit Management System** – 20 welcome credits, atomic deduction, insufficient credit handling, refunds, `CreditHistory`.
10. **Phase 10: Razorpay Integration** – Packages, create-order, Checkout, verify signature, webhook, idempotency, transaction history.
11. **Phase 11: Settings & User Management** – Profile, password change, account info, logout.
12. **Phase 12: Testing & Security** – API/UI testing, rate limiting, validation, authorization, responsive checks.
13. **Phase 13: Deployment** – Production env vars, Vercel (frontend), Render (backend), MongoDB Atlas, live verification.

---

## 7. Detailed Task Breakdown

### Phase 1: Project Initialization
- [x] **P1-T1: Initialize Frontend (React + Vite + Tailwind)** | *Priority:* Critical | *Deps:* None | *Output:* `frontend/` with Tailwind configured | *AC:* `npm run dev` renders cleanly | *Test:* Verify Tailwind classes apply | *Status:* Completed
- [x] **P1-T2: Initialize Backend (Node + Express + Mongoose)** | *Priority:* Critical | *Deps:* None | *Output:* `backend/server.js` with `/health` endpoint | *AC:* Server starts on configured port | *Test:* `GET /health` returns `200 OK` | *Status:* Completed
- [x] **P1-T3: Configure MongoDB Atlas & `.env.example`** | *Priority:* Critical | *Deps:* P1-T2 | *Output:* `backend/config/db.js` | *AC:* Successful DB connection log | *Test:* Connection succeeds with valid URI | *Status:* Completed (Awaiting user `MONGODB_URI` in `.env`)

### Phase 2: Design Integration
- [x] **P2-T1: Configure Design System Tokens** | *Priority:* High | *Deps:* P1-T1 | *Output:* `frontend/src/index.css` matching `pixelai_design_system.md` | *AC:* All brand colors & fonts available | *Test:* Visual & build check | *Status:* Completed
- [x] **P2-T2: Build Core Layouts & Navigation** | *Priority:* High | *Deps:* P2-T1 | *Output:* `MainLayout`, `DashboardLayout`, `Navbar`, `Sidebar`, `Footer`, `AppRoutes` | *AC:* Responsive sidebar/navbar across viewports | *Test:* Route navigation & `npm run build` pass | *Status:* Completed

### Phase 3: Landing Page
- [ ] **P3-T1: Implement Landing Page (`/`)** | *Priority:* High | *Deps:* P2-T2 | *Output:* `LandingPage.jsx` matching `design/landing-page/code.html` | *AC:* Hero, Features, Pricing preview, Footer render | *Test:* Responsive check (mobile/desktop) | *Status:* Not Started

### Phase 4: Authentication
- [ ] **P4-T1: Backend Auth Models & Endpoints** | *Priority:* Critical | *Deps:* P1-T3 | *Output:* `User.js`, `CreditHistory.js`, `/api/auth/*` | *AC:* Signup grants 20 credits; login returns JWT | *Test:* Postman/Supertest for signup, login, `/me` | *Status:* Not Started
- [ ] **P4-T2: Google OAuth Backend Verification** | *Priority:* High | *Deps:* P4-T1 | *Output:* `POST /api/auth/google` | *AC:* Verifies Google token & creates/logs in user | *Test:* Valid/invalid token tests | *Status:* Not Started
- [ ] **P4-T3: Frontend Auth Pages & Context** | *Priority:* Critical | *Deps:* P4-T1, P2-T2 | *Output:* `AuthContext`, `LoginPage`, `SignupPage`, `ProtectedRoute` | *AC:* Unauthenticated users redirected to `/login` | *Test:* Full auth flow in browser | *Status:* Not Started

### Phase 5: Dashboard
- [ ] **P5-T1: Implement Dashboard (`/dashboard`)** | *Priority:* High | *Deps:* P4-T3 | *Output:* `DashboardPage.jsx` matching `design/dashboard/code.html` | *AC:* Displays credits, tool cards, recent projects | *Test:* Data loads from `/api/auth/me` & `/api/projects` | *Status:* Not Started

### Phase 6: Image Upload System
- [ ] **P6-T1: Backend Multer & Cloudinary Config** | *Priority:* Critical | *Deps:* P1-T2 | *Output:* `uploadMiddleware.js`, `cloudinaryService.js` | *AC:* Validates `JPG/PNG/WEBP` <= 10MB | *Test:* Reject invalid MIME/oversized files | *Status:* Not Started
- [ ] **P6-T2: Frontend Drag-and-Drop UploadZone** | *Priority:* High | *Deps:* P2-T2 | *Output:* `UploadZone.jsx` | *AC:* Instant local preview & validation errors | *Test:* Upload valid & invalid files | *Status:* Not Started

### Phase 7: AI Image Processing
- [ ] **P7-T1: Before/After Slider & Editor Workspace** | *Priority:* High | *Deps:* P6-T2 | *Output:* `BeforeAfterSlider.jsx`, `EditorPage.jsx` | *AC:* Smooth split comparison & download | *Test:* Slider interaction works | *Status:* Not Started
- [ ] **P7-T2: AI Background Remover (`/api/image/remove-bg`)** | *Priority:* Critical | *Deps:* P6-T1, P9-T1 | *Output:* `clearBackdropService.js` + `/background-remover` | *AC:* Removes BG, saves to Cloudinary, deducts 5 credits | *Test:* End-to-end BG removal & refund on error | *Status:* Not Started
- [ ] **P7-T3: Image Resizer (`/api/image/resize`)** | *Priority:* High | *Deps:* P6-T1, P9-T1 | *Output:* Resize endpoint + `/resize` page | *AC:* Resizes image, deducts 1 credit | *Test:* Verify output dimensions | *Status:* Not Started
- [ ] **P7-T4: Image Compressor (`/api/image/compress`)** | *Priority:* High | *Deps:* P6-T1, P9-T1 | *Output:* Compress endpoint + `/compress` page | *AC:* Compresses image, shows % saved, deducts 1 credit | *Test:* Verify reduced file size | *Status:* Not Started
- [ ] **P7-T5: Image Filters (`/api/image/filter`)** | *Priority:* Medium | *Deps:* P6-T1, P9-T1 | *Output:* Filter endpoint + `/filters` page | *AC:* Applies selected filter, deducts 1 credit | *Test:* Verify filtered output | *Status:* Not Started
- [ ] **P7-T6: Format Converter (`/api/image/convert`)** | *Priority:* Medium | *Deps:* P6-T1, P9-T1 | *Output:* Convert endpoint + `/converter` page | *AC:* Converts to `PNG/JPG/WEBP/AVIF`, deducts 1 credit | *Test:* Verify output format | *Status:* Not Started

### Phase 8: Projects Management
- [ ] **P8-T1: Projects API & Gallery (`/projects`)** | *Priority:* High | *Deps:* P7-T1 | *Output:* `Project.js`, `GET /api/projects`, `DELETE /api/projects/:id`, `ProjectsPage.jsx` | *AC:* Filter by tool, download, delete own projects | *Test:* Ownership isolation check | *Status:* Not Started

### Phase 9: Credit Management System
- [ ] **P9-T1: Atomic Credit Service & `/api/credits`** | *Priority:* Critical | *Deps:* P4-T1 | *Output:* `creditService.js`, `config/credits.js`, `GET /api/credits` | *AC:* Atomic `$inc`, `402` on low balance, auto-refund on failure | *Test:* Concurrent request race-condition test | *Status:* Not Started

### Phase 10: Razorpay Integration
- [ ] **P10-T1: Razorpay Order, Verify & Webhook** | *Priority:* Critical | *Deps:* P9-T1 | *Output:* `Transaction.js`, `/api/payment/*` | *AC:* HMAC-SHA256 verified, idempotent credit grant | *Test:* Test mode checkout & duplicate webhook test | *Status:* Not Started
- [ ] **P10-T2: Pricing, Success & History UI** | *Priority:* High | *Deps:* P10-T1 | *Output:* `PricingPage.jsx`, `PaymentSuccessPage.jsx` | *AC:* Checkout opens, credits update immediately | *Test:* Full Razorpay test payment flow | *Status:* Not Started

### Phase 11: Settings & User Management
- [ ] **P11-T1: Settings Page (`/settings`)** | *Priority:* Medium | *Deps:* P4-T3, P10-T1 | *Output:* `SettingsPage.jsx` | *AC:* Update profile/password, view transaction history | *Test:* Password change & re-login | *Status:* Not Started

### Phase 12: Testing & Security
- [ ] **P12-T1: Security Hardening & E2E Testing** | *Priority:* Critical | *Deps:* P11-T1 | *Output:* Rate limiters, CORS, input validation, test report | *AC:* All security checks & core flows pass | *Test:* Full regression suite | *Status:* Not Started

### Phase 13: Deployment
- [ ] **P13-T1: Production Deployment (Vercel + Render)** | *Priority:* Critical | *Deps:* P12-T1 | *Output:* Live frontend & backend URLs | *AC:* All features work in production | *Test:* Smoke test auth, image edit, and payment | *Status:* Not Started

---

## 8. Database Implementation Plan

Implement in order:
1. **`User`**: `name`, `email` (unique), `password` (hashed), `googleId` (sparse unique), `authProvider` (`local`/`google`), `avatar`, `credits` (default `20`), `role`, `timestamps`.
2. **`CreditHistory`**: `userId` (indexed ref), `type` (`signup_bonus`/`purchase`/`deduction`/`refund`), `amount`, `balanceAfter`, `description`, `referenceId` (indexed), `timestamps`.
3. **`Project`**: `userId` (indexed ref), `title`, `toolType`, `originalImageUrl`, `originalPublicId`, `processedImageUrl`, `processedPublicId`, `metadata`, `creditsUsed`, `timestamps`.
4. **`Transaction`**: `userId` (indexed ref), `packageId`, `amount`, `creditsAdded`, `razorpayOrderId` (unique), `razorpayPaymentId` (sparse unique), `razorpaySignature`, `status` (`created`/`paid`/`failed`), `timestamps`.

---

## 9. API Implementation Plan

1. **Auth**: `POST /api/auth/signup` → `POST /api/auth/login` → `POST /api/auth/google` → `GET /api/auth/me`
2. **Credits**: `GET /api/credits` (depends on Auth)
3. **Image Processing**: `POST /api/image/remove-bg` → `resize` → `compress` → `filter` → `convert` (depends on Auth, Multer, Cloudinary, CreditService)
4. **Projects**: `GET /api/projects` → `DELETE /api/projects/:id` (depends on Auth, Image Processing)
5. **Payments**: `POST /api/payment/create-order` → `POST /api/payment/verify` → `POST /api/payment/webhook` → `GET /api/payment/history` (depends on Auth, CreditService)

---

## 10. UI Integration Plan

- Preserve the dark-first studio aesthetic from `design/assets/pixelai_design_system.md` (`#09090F` background, `#141421` cards, `#8B5CF6` primary, `#6366F1` secondary).
- Convert `design/landing-page/code.html`, `design/dashboard/code.html`, and `design/image-editor/code.html` into modular React components without altering their visual design.
- Build missing screens (`login`, `signup`, `projects`, `pricing`, `settings`, and individual tool views) using the exact same component library and Tailwind tokens.

---

## 11. Dependencies

```mermaid
flowchart TD
    P1[Phase 1: Init] --> P2[Phase 2: Design System]
    P1 --> P4[Phase 4: Auth & DB]
    P2 --> P3[Phase 3: Landing Page]
    P4 --> P5[Phase 5: Dashboard]
    P4 --> P9[Phase 9: Credit System]
    P1 --> P6[Phase 6: Upload & Cloudinary]
    P6 --> P7[Phase 7: AI Image Processing]
    P9 --> P7
    P7 --> P8[Phase 8: Projects]
    P9 --> P10[Phase 10: Razorpay]
    P4 --> P11[Phase 11: Settings]
    P10 --> P11
    P8 --> P12[Phase 12: Testing & Security]
    P11 --> P12
    P12 --> P13[Phase 13: Deployment]
```

---

## 12. Testing Strategy

- **Backend**: API integration tests for auth, atomic credit deduction/refund, file upload validation, and Razorpay signature/webhook idempotency.
- **Frontend**: Manual & component verification of protected routes, upload validation, Before/After slider, and responsive breakpoints (`375px`, `768px`, `1280px+`).

---

## 13. Security Checklist

- [ ] Passwords hashed with `bcryptjs` (salt >= 10).
- [ ] JWT secret & API keys stored in `.env` (never committed).
- [ ] CORS restricted to frontend origin.
- [ ] `multer` enforces `JPG/PNG/WEBP` and `<= 10MB`.
- [ ] `express-rate-limit` on `/api/auth/*` and `/api/image/*`.
- [ ] Razorpay `HMAC-SHA256` signature verified on `/verify` and `/webhook`.
- [ ] All queries scoped to `req.user.id`.

---

## 14. Deployment Strategy

- **Database**: MongoDB Atlas production cluster with IP allowlist & strong credentials.
- **Backend**: Render Web Service (`node server.js`) with production env vars.
- **Frontend**: Vercel connected to `frontend/` with `VITE_API_URL` pointing to Render.

---

## 15. Acceptance Criteria

- Users can register/login (Email or Google) and receive 20 free credits.
- All 5 image tools process images, store results in Cloudinary, and deduct/refund credits atomically.
- Razorpay payments verify signatures and grant credits exactly once.
- Users can view, compare, download, and delete their own projects.

---

## 16. Development Progress Tracker

| Phase | Status | Notes |
| :--- | :--- | :--- |
| Phase 1: Project Initialization | Completed | Frontend & Backend initialized, MongoDB Atlas connected |
| Phase 2: Design Integration | Completed | All 13+ routes, layouts, and Stitch design tokens integrated |
| Phase 3: Backend Foundation & DB | Completed | 4 Mongoose models, error/404 middleware, `/api/db-status`, Axios `api.js` |
| Phase 4: Authentication | Completed | Signup, Login, Google OAuth, HttpOnly JWT cookies, `AuthContext`, `ProtectedRoute` |
| Phase 5: Dashboard & Profile | Completed | Real user profile, stats, recent projects, Settings profile edit & Cloudinary avatar upload |
| Phase 6: Image Upload System | Completed | `sharp` validation, Cloudinary upload/delete, `ImageUpload`, `Editor`, `BackgroundRemover`, `Projects` |
| Phase 7: AI Image Processing | Completed (BG Remover) | ClearBackdrop adapter, `POST /api/image/remove-background`, `ImageComparison`, `BackgroundRemover` |
| Phase 8: Projects & Image Tools | Completed | `imageProcessingService`, `/resize`, `/compress`, `/filter`, `/convert`, `DownloadButton`, `Projects` modal & filters |
| Phase 9: Credit Management System | Completed | `creditConfig.js`, atomic `creditService.js`, idempotent deductions/refunds, `/api/credits/*`, `CreditHistory.jsx` |
| Phase 10: Razorpay Integration | Skipped | Intentionally skipped per project scope |
| Phase 11: Testing, Security & Deployment Prep | Completed (Local Verified) | Helmet, trust proxy, `vercel.json`, React `lazy()` code splitting, build & API checks passed; awaiting Render/Vercel deploy |
| Phase 12 – Phase 13 | Not Started | — |

---

## 17. Future Enhancements

- AI Image Generation, Upscaling, Object Removal, Inpainting, Style Transfer, Batch Processing, Subscriptions, Admin Dashboard, and Team Collaboration (per `PRD.md` Section 14).

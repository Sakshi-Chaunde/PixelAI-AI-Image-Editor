# PixelAI – AI-Powered Image Editor Platform
## Product Requirements Document (PRD)

**Version:** 1.0  
**Status:** Draft / Implementation-Ready  
**Product Name:** PixelAI  
**Product Type:** AI Image Editor SaaS  

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Technology Stack](#2-technology-stack)
3. [Core Features & Functional Requirements](#3-core-features--functional-requirements)
4. [Credit System & Business Rules](#4-credit-system--business-rules)
5. [Database Design](#5-database-design)
6. [Backend API Documentation](#6-backend-api-documentation)
7. [Frontend Pages & Routes](#7-frontend-pages--routes)
8. [UI/UX Requirements](#8-uiux-requirements)
9. [System Architecture](#9-system-architecture)
10. [Security Requirements](#10-security-requirements)
11. [Non-Functional Requirements](#11-non-functional-requirements)
12. [Development Roadmap](#12-development-roadmap)
13. [Acceptance Criteria](#13-acceptance-criteria)
14. [Future Enhancements](#14-future-enhancements)

---

## 1. Product Overview

### 1.1 Description
**PixelAI** is an AI-powered image editing SaaS platform that allows users to upload, edit, enhance, resize, compress, convert, and download images using AI-powered and standard image processing tools. The platform provides user authentication (email/password and Google OAuth), cloud image storage, editing history, credit-based usage tracking, and online payment integration.

### 1.2 Target Audience
- Content creators, social media managers, and digital marketers needing quick background removal, resizing, and format conversion.
- E-commerce sellers preparing product photos.
- Designers and developers looking for fast, browser-based image optimization and transformation.

### 1.3 Value Proposition
- **All-in-One Workspace:** Combines AI background removal with essential utilities (resize, compress, filters, format conversion) in a single dark-themed SaaS interface.
- **Pay-As-You-Go Credits:** No mandatory recurring subscription; users start with 20 free credits and purchase credit packages as needed.
- **Cloud History:** All processed images are stored in Cloudinary and linked to the user's project history for anytime re-download or comparison.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | Component-based SPA UI |
| | Tailwind CSS | Utility-first styling & dark theme |
| | React Router DOM | Client-side routing & protected routes |
| | Axios | HTTP client with interceptors for JWT |
| | Context API | Global state (Auth, Credits, Theme/Toasts) |
| **Backend** | Node.js & Express.js | RESTful API server |
| | MongoDB Atlas & Mongoose | NoSQL database & ODM |
| **Authentication** | JWT (JSON Web Tokens) | Stateless/cookie-backed session auth |
| | bcryptjs | Password hashing |
| | Google OAuth 2.0 | Social sign-in |
| **Image Processing** | Cloudinary | Cloud storage, CDN, resize, compress, filters, format conversion |
| | ClearBackdrop API | AI-powered background removal |
| **Payments** | Razorpay | Order creation, checkout, signature & webhook verification |
| **Deployment** | Vercel | Frontend hosting & CDN |
| | Render | Backend Node.js web service |

---

## 3. Core Features & Functional Requirements

### 3.1 Landing Page (`/`)
- Hero section with product value proposition, CTA buttons ("Get Started Free", "View Pricing"), and visual before/after showcase.
- Feature highlights grid (AI Background Remover, Smart Resizer, Lossless/Lossy Compressor, Filters & Effects, Format Converter).
- Pricing preview section displaying credit packages.
- Navigation bar with Login, Sign Up, and Dashboard (if authenticated) links.

### 3.2 User Registration (`/signup`)
- Registration form: Full Name, Email, Password, Confirm Password.
- Client-side and server-side validation (valid email, minimum password length 8 chars).
- On success: hashes password with `bcryptjs`, creates user with **20 initial free credits**, records initial credit grant in `CreditHistory`, issues JWT, and redirects to `/dashboard`.

### 3.3 User Login (`/login`)
- Login form: Email and Password.
- Verifies credentials against hashed password in MongoDB.
- Issues JWT (HTTP-only cookie or Bearer token) and redirects to `/dashboard`.
- Displays clear error messages for invalid credentials without leaking account existence.

### 3.4 Google Authentication
- "Continue with Google" button on `/login` and `/signup`.
- Verifies Google ID token on the backend (`POST /api/auth/google`).
- If user exists by email/googleId, logs them in; otherwise creates a new user with `authProvider: 'google'` and **20 initial free credits**.

### 3.5 User Dashboard (`/dashboard`)
- Displays current credit balance, total projects created, and recent activity.
- Quick-action cards for all 5 editing tools (Background Remover, Resize, Compress, Filters, Converter).
- Recent Projects gallery (last 4–6 edited images) with quick download and delete actions.

### 3.6 AI Image Editor (`/editor`)
- Unified workspace allowing users to upload an image once and switch between tools (Remove BG, Resize, Compress, Filters, Convert) or launch specific tool views.
- Displays real-time credit cost for the selected operation before execution.

### 3.7 Image Upload and Preview
- Drag-and-drop and file-picker upload zone.
- Supported formats: `JPG`, `JPEG`, `PNG`, `WEBP`.
- Maximum file size: `10 MB` (configurable).
- Instant local preview before sending to the backend.

### 3.8 AI Background Remover (`/background-remover`)
- Sends uploaded image to ClearBackdrop API via backend.
- Returns transparent PNG stored in Cloudinary.
- Deducts **5 credits** upon successful processing.

### 3.9 Image Resizer (`/resize`)
- Inputs: Width (px), Height (px), Maintain Aspect Ratio toggle, Fit/Crop mode.
- Uses Cloudinary transformation or sharp/Cloudinary upload transformation.
- Deducts **1 credit** upon successful processing.

### 3.10 Image Compressor (`/compress`)
- Inputs: Quality slider (10%–100%) or preset levels (Low, Medium, High compression).
- Displays original file size vs. compressed file size and percentage saved.
- Deducts **1 credit** upon successful processing.

### 3.11 Image Filters and Effects (`/filters`)
- Presets & adjustments: Grayscale, Sepia, Blur, Brightness, Contrast, Saturation, Sharpen.
- Live CSS/Canvas preview where applicable, with final server/Cloudinary rendering for download.
- Deducts **1 credit** upon successful processing.

### 3.12 Image Format Converter (`/converter`)
- Target format selector: `PNG`, `JPG`, `WEBP`, `AVIF`.
- Converts image via Cloudinary and provides downloadable output.
- Deducts **1 credit** upon successful processing.

### 3.13 Before-and-After Image Comparison
- Interactive split-slider component comparing the original uploaded image (left) and the processed image (right).
- Available on all tool result views.

### 3.14 My Projects and Image History (`/projects`)
- Paginated/filterable grid of all user-processed images.
- Filter by tool type (`remove-bg`, `resize`, `compress`, `filter`, `convert`).
- Actions: View full size, Before/After compare, Download, Delete project (removes from MongoDB and optionally Cloudinary).

### 3.15 Cloudinary Image Storage
- Original and processed images are uploaded to dedicated Cloudinary folders (e.g., `pixelai/originals/{userId}`, `pixelai/processed/{userId}`).
- Stores `public_id` and `secure_url` in MongoDB `Project` documents.

### 3.16 User Profile and Settings (`/settings`)
- View/edit display name and avatar.
- Change password (for email/password users).
- View account type (`local` or `google`), current credit balance, and link to Transaction History.

### 3.17 Credit Management System
- Real-time credit balance displayed in the top navbar/sidebar.
- Pre-flight credit check before any image processing.
- Atomic deduction and automatic refund on processing failure.

### 3.18 Pricing and Credit Packages (`/pricing`)
- Displays Starter, Pro, and Business credit packages with clear INR (`₹`) pricing and credit amounts.
- "Buy Credits" button initiates Razorpay Checkout.

### 3.19 Razorpay Payment Integration
- Backend creates a Razorpay Order (`POST /api/payment/create-order`).
- Frontend opens Razorpay Checkout modal.
- On payment completion, frontend calls `POST /api/payment/verify` with `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`.
- Webhook (`POST /api/payment/webhook`) acts as an asynchronous fallback to ensure idempotent fulfillment.

### 3.20 Transaction History
- Accessible from `/settings` or `/pricing` (and via `GET /api/payment/history`).
- Lists all credit purchases with Date, Package Name, Amount (`₹`), Credits Added, Status (`paid`, `pending`, `failed`), and Order ID.

### 3.21 Admin Management (Future Scope)
- Role-based access (`role: 'admin'`) for managing users, viewing platform-wide credit usage, and adjusting package pricing.

---

## 4. Credit System & Business Rules

> **Note:** All credit costs, initial grants, and package prices must be stored in a centralized backend configuration (e.g., `config/credits.js` or environment/database config) so they can be updated without rewriting business logic.

### 4.1 Initial Grant & Operation Costs

| Item | Value | Configurable Key |
| :--- | :--- | :--- |
| **Initial Free Credits** | 20 credits | `INITIAL_FREE_CREDITS` |
| **Background Removal** | 5 credits | `COST_REMOVE_BG` |
| **Image Resize** | 1 credit | `COST_RESIZE` |
| **Image Compression** | 1 credit | `COST_COMPRESS` |
| **Image Filters** | 1 credit | `COST_FILTER` |
| **Format Conversion** | 1 credit | `COST_CONVERT` |

### 4.2 Credit Packages

| Package ID | Name | Price (INR) | Credits | Bonus / Value |
| :--- | :--- | :--- | :--- | :--- |
| `starter` | Starter | ₹99 | 100 | ₹0.99 / credit |
| `pro` | Pro | ₹299 | 350 | ₹0.85 / credit |
| `business` | Business | ₹699 | 1000 | ₹0.70 / credit |

### 4.3 Credit Lifecycle & Business Rules
1. **Credit Balance Validation:** Before invoking any external API (ClearBackdrop or Cloudinary), the backend checks if `user.credits >= operationCost`.
2. **Insufficient Credit Handling:** If `user.credits < operationCost`, the API immediately returns `402 Payment Required` (or `400 Bad Request` with `code: 'INSUFFICIENT_CREDITS'`). The frontend displays a toast/modal prompting the user to visit `/pricing`.
3. **Atomic Credit Updates:** Credit deductions use MongoDB atomic `$inc` with a query condition `{ _id: userId, credits: { $gte: cost } }` (or MongoDB transactions) to prevent race conditions and negative balances.
4. **Prevention of Duplicate Deductions:** Each processing request generates or accepts a unique `requestId` (idempotency key). `CreditHistory` logs the `requestId` so duplicate retries do not double-charge.
5. **Failed Processing Refunds:** If ClearBackdrop or Cloudinary fails after credits are reserved/deducted, the backend immediately executes an atomic refund (`$inc: { credits: +cost }`) and logs a `refund` entry in `CreditHistory`.
6. **Payment Verification & Fulfillment:** Credits are only added after cryptographic verification of the Razorpay signature (`HMAC-SHA256`). Idempotency ensures that if both `/verify` and `/webhook` fire for the same `orderId`, credits are granted **exactly once**.

---

## 5. Database Design

### 5.1 `User` Schema
| Field | Type | Required | Constraints / Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | String | Yes | Trim, min 2 chars | User's full name |
| `email` | String | Yes | Unique, lowercase, indexed | User's email address |
| `password` | String | Conditional | Min 8 chars (hashed); required if `authProvider === 'local'` | Hashed password |
| `googleId` | String | No | Sparse unique index | Google OAuth subject ID |
| `authProvider` | String | Yes | Enum: `['local', 'google']`, default `'local'` | Authentication method |
| `avatar` | String | No | Default `""` | Profile image URL |
| `credits` | Number | Yes | Min 0, default `20` | Current credit balance |
| `role` | String | Yes | Enum: `['user', 'admin']`, default `'user'` | Access role |
| `createdAt` | Date | Auto | `timestamps: true` | Account creation timestamp |
| `updatedAt` | Date | Auto | `timestamps: true` | Last update timestamp |

### 5.2 `Project` Schema
| Field | Type | Required | Constraints / Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | ObjectId | Yes | Ref: `'User'`, indexed | Owner of the project |
| `title` | String | No | Default `'Untitled Project'` | Project display name |
| `toolType` | String | Yes | Enum: `['remove-bg', 'resize', 'compress', 'filter', 'convert']` | Tool used |
| `originalImageUrl` | String | Yes | Valid URL | Cloudinary URL of original |
| `originalPublicId` | String | Yes | String | Cloudinary public_id of original |
| `processedImageUrl` | String | Yes | Valid URL | Cloudinary URL of result |
| `processedPublicId` | String | Yes | String | Cloudinary public_id of result |
| `metadata` | Object | No | `{ width, height, format, originalSize, processedSize }` | Image dimensions & size stats |
| `creditsUsed` | Number | Yes | Min 0 | Credits deducted for this job |
| `createdAt` | Date | Auto | `timestamps: true` | Creation timestamp |

### 5.3 `Transaction` Schema
| Field | Type | Required | Constraints / Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | ObjectId | Yes | Ref: `'User'`, indexed | Purchasing user |
| `packageId` | String | Yes | Enum: `['starter', 'pro', 'business']` | Purchased package |
| `amount` | Number | Yes | Min 1 (in INR) | Amount paid |
| `creditsAdded` | Number | Yes | Min 1 | Credits granted |
| `razorpayOrderId` | String | Yes | Unique, indexed | Razorpay order ID |
| `razorpayPaymentId` | String | No | Sparse unique | Razorpay payment ID |
| `razorpaySignature` | String | No | String | Verified signature |
| `status` | String | Yes | Enum: `['created', 'paid', 'failed']`, default `'created'` | Payment status |
| `createdAt` | Date | Auto | `timestamps: true` | Order creation time |
| `updatedAt` | Date | Auto | `timestamps: true` | Last status update |

### 5.4 `CreditHistory` Schema
| Field | Type | Required | Constraints / Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `userId` | ObjectId | Yes | Ref: `'User'`, indexed | User affected |
| `type` | String | Yes | Enum: `['signup_bonus', 'purchase', 'deduction', 'refund']` | Ledger event type |
| `amount` | Number | Yes | Positive for credit, negative for debit | Credit delta |
| `balanceAfter` | Number | Yes | Min 0 | User balance after event |
| `description` | String | Yes | String | Human-readable reason |
| `referenceId` | String | No | Indexed | `projectId`, `orderId`, or `requestId` |
| `createdAt` | Date | Auto | `timestamps: true` | Event timestamp |

---

## 6. Backend API Documentation

All protected routes require `Authorization: Bearer <token>` (or valid HTTP-only JWT cookie).

### 6.1 Authentication Endpoints

| Method | Endpoint | Auth | Request Body | Success Response (`200`/`201`) |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Public | `{ name, email, password }` | `{ success: true, token, user: { id, name, email, credits } }` |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | `{ success: true, token, user: { id, name, email, credits } }` |
| `POST` | `/api/auth/google` | Public | `{ credential }` (Google ID Token) | `{ success: true, token, user: { id, name, email, credits, avatar } }` |
| `GET` | `/api/auth/me` | Protected | — | `{ success: true, user: { id, name, email, credits, avatar, authProvider } }` |

### 6.2 Image Processing Endpoints
All image processing endpoints accept `multipart/form-data` with an `image` file field plus tool-specific parameters.

| Method | Endpoint | Auth | Parameters (`form-data`) | Cost | Success Response (`200`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/image/remove-bg` | Protected | `image` (File) | 5 | `{ success: true, project, creditsRemaining }` |
| `POST` | `/api/image/resize` | Protected | `image`, `width`, `height`, `maintainAspect` | 1 | `{ success: true, project, creditsRemaining }` |
| `POST` | `/api/image/compress` | Protected | `image`, `quality` (10–100) | 1 | `{ success: true, project, creditsRemaining }` |
| `POST` | `/api/image/filter` | Protected | `image`, `filterType`, `intensity` | 1 | `{ success: true, project, creditsRemaining }` |
| `POST` | `/api/image/convert` | Protected | `image`, `targetFormat` (`png`/`jpg`/`webp`/`avif`) | 1 | `{ success: true, project, creditsRemaining }` |

### 6.3 Projects & Credits Endpoints

| Method | Endpoint | Auth | Query / Params | Success Response (`200`) |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/projects` | Protected | `?page=1&limit=12&toolType=all` | `{ success: true, projects: [...], total, page, pages }` |
| `DELETE` | `/api/projects/:id` | Protected | `:id` (Project ObjectId) | `{ success: true, message: "Project deleted" }` |
| `GET` | `/api/credits` | Protected | — | `{ success: true, credits, history: [...] }` |

### 6.4 Payment Endpoints

| Method | Endpoint | Auth | Request Body | Success Response (`200`) |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/payment/create-order` | Protected | `{ packageId }` (`starter`/`pro`/`business`) | `{ success: true, orderId, amount, currency: "INR", keyId }` |
| `POST` | `/api/payment/verify` | Protected | `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }` | `{ success: true, creditsAdded, creditsRemaining }` |
| `POST` | `/api/payment/webhook` | Public (Razorpay Signature) | Razorpay event payload | `{ status: "ok" }` |
| `GET` | `/api/payment/history` | Protected | — | `{ success: true, transactions: [...] }` |

### 6.5 Standard Error Format
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_CREDITS",
    "message": "You need 5 credits for this operation, but only have 2."
  }
}
```

---

## 7. Frontend Pages & Routes

| Route | Access | Key Components & Functionality |
| :--- | :--- | :--- |
| `/` | Public | Landing page: Hero, Before/After demo, Features grid, Pricing preview, Footer |
| `/login` | Public (Guest) | Email/Password form, Google OAuth button, link to `/signup` |
| `/signup` | Public (Guest) | Registration form, Google OAuth button, link to `/login` |
| `/dashboard` | Protected | Sidebar layout, Credit balance card, Quick tool launchers, Recent projects |
| `/editor` | Protected | Unified editor workspace with tool switcher, upload zone, and preview |
| `/background-remover` | Protected | Upload zone, AI Remove BG action, Before/After slider, Download button |
| `/resize` | Protected | Upload zone, Width/Height/Aspect controls, Before/After slider, Download |
| `/compress` | Protected | Upload zone, Quality slider, Size savings badge, Download |
| `/filters` | Protected | Upload zone, Filter preset cards & intensity slider, Before/After, Download |
| `/converter` | Protected | Upload zone, Format selector (`PNG`/`JPG`/`WEBP`/`AVIF`), Download |
| `/projects` | Protected | Filterable grid of past projects, Compare modal, Download, Delete |
| `/pricing` | Public/Protected | 3 Credit package cards (Starter, Pro, Business), Razorpay checkout trigger |
| `/payment/success` | Protected | Confirmation screen showing credits added, order ID, and CTA to Dashboard |
| `/settings` | Protected | Profile info, Password update, Credit balance, Transaction history table |

---

## 8. UI/UX Requirements

### 8.1 Design System & Color Palette
- **Theme:** Premium modern dark-mode SaaS UI with subtle purple-to-blue gradients.
- **Background:** `#09090F` (Primary canvas)
- **Secondary Surface:** `#141421` (Cards, sidebar, modals)
- **Primary Accent:** `#8B5CF6` (Violet/Purple buttons, active states)
- **Secondary Accent:** `#6366F1` (Indigo gradients, highlights)
- **Primary Text:** `#F8FAFC`
- **Muted Text:** `#94A3B8`

### 8.2 UX & Interaction Standards
- **Responsive Layout:** Collapsible sidebar on desktop; bottom/drawer navigation on mobile.
- **Interactive Upload:** Drag-and-drop zone with hover glow, file type/size validation feedback, and instant preview.
- **Feedback:** Smooth loading spinners/skeletons during AI processing; toast notifications for success, errors, and credit deductions.
- **Comparison:** Smooth draggable Before-and-After split slider on all processed outputs.

---

## 9. System Architecture

### 9.1 Overall System Architecture
```mermaid
flowchart LR
    User["User Browser (React + Vite)"] -->|HTTPS / REST| API["Backend API (Node.js + Express on Render)"]
    User -->|OAuth| Google["Google OAuth 2.0"]
    User -->|Checkout| Razorpay["Razorpay Checkout"]
    API -->|Mongoose| DB["MongoDB Atlas"]
    API -->|Upload / Transform| Cloudinary["Cloudinary CDN"]
    API -->|Remove BG| ClearBackdrop["ClearBackdrop API"]
    Razorpay -->|Webhook| API
```

### 9.2 User Authentication Flow
```mermaid
sequenceDiagram
    participant U as User
    participant FE as React Frontend
    participant BE as Express Backend
    participant DB as MongoDB Atlas

    U->>FE: Submit Login / Google OAuth
    FE->>BE: POST /api/auth/login or /google
    BE->>DB: Find or Create User (20 free credits if new)
    DB-->>BE: User Document
    BE-->>FE: JWT Token + User Profile
    FE->>FE: Store Token & Redirect to /dashboard
```

### 9.3 Image Processing & Credit Deduction Workflow
```mermaid
sequenceDiagram
    participant U as User
    participant BE as Express Backend
    participant DB as MongoDB Atlas
    participant AI as ClearBackdrop / Cloudinary

    U->>BE: POST /api/image/remove-bg (Image + JWT)
    BE->>DB: Atomic Check & Deduct Credits ($gte: 5)
    alt Insufficient Credits
        DB-->>BE: Null / Failed
        BE-->>U: 402 Insufficient Credits
    else Credits Deducted
        BE->>AI: Process Image & Store Result
        alt Processing Fails
            AI-->>BE: Error
            BE->>DB: Atomic Refund (+5 Credits) + Log Refund
            BE-->>U: 500 Processing Failed (Credits Refunded)
        else Processing Succeeds
            AI-->>BE: Processed Image URL
            BE->>DB: Save Project + Log CreditHistory
            BE-->>U: 200 OK (Project + Remaining Credits)
        end
    end
```

### 9.4 Payment Workflow (Razorpay)
```mermaid
sequenceDiagram
    participant U as User
    participant FE as React Frontend
    participant BE as Express Backend
    participant RP as Razorpay
    participant DB as MongoDB Atlas

    U->>FE: Click "Buy Credits" (Package)
    FE->>BE: POST /api/payment/create-order
    BE->>RP: Create Order
    RP-->>BE: order_id
    BE->>DB: Save Transaction (status: created)
    BE-->>FE: order_id + keyId
    FE->>RP: Open Razorpay Checkout
    U->>RP: Complete Payment
    RP-->>FE: payment_id + signature
    FE->>BE: POST /api/payment/verify
    BE->>BE: Verify HMAC-SHA256 Signature
    BE->>DB: Idempotent Update (status: paid, +Credits)
    BE-->>FE: 200 OK (Credits Added)
```

---

## 10. Security Requirements

1. **Password Hashing:** All local passwords hashed using `bcryptjs` with a salt factor of `10+`.
2. **JWT & Cookies:** Tokens signed with a strong `JWT_SECRET`, short/moderate expiration (e.g., `7d`), and transmitted via `Authorization` header or `HttpOnly`, `Secure`, `SameSite=Lax` cookies.
3. **Environment Variables:** All secrets (`MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `CLEARBACKDROP_API_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) stored in `.env` and never committed to Git.
4. **CORS:** Restricted to the deployed Vercel frontend origin and local development URL.
5. **Input & File Validation:** Validate MIME types (`image/jpeg`, `image/png`, `image/webp`) and file size (`<= 10MB`) using `multer` before processing.
6. **Rate Limiting:** Apply `express-rate-limit` on `/api/auth/*` and `/api/image/*` to prevent brute-force and API abuse.
7. **Payment & Webhook Verification:** Verify Razorpay signatures using `crypto.createHmac('sha256', secret)` on both `/verify` and `/webhook`.
8. **User Data Isolation:** Every `Project`, `Transaction`, and `CreditHistory` query must filter by `req.user.id` so users can only access or delete their own resources.

---

## 11. Non-Functional Requirements

- **Performance:** Standard UI pages load in `< 2s`; image processing endpoints respond within `3–10s` depending on external AI API latency.
- **Scalability:** Stateless Express backend allows horizontal scaling on Render; Cloudinary CDN handles global image delivery.
- **Reliability & Data Consistency:** Atomic MongoDB updates and idempotent payment/credit handlers prevent race conditions and double-charging.
- **Responsive Compatibility:** Full support for desktop (`1280px+`), tablet (`768px+`), and mobile (`375px+`) viewports.
- **Error Handling:** Centralized Express error-handling middleware returning structured JSON errors without exposing stack traces in production.

---

## 12. Development Roadmap

| Phase | Name | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 1** | Project Setup & UI Design | Initialize React (Vite) + Tailwind CSS; configure dark theme, routing, and base layout |
| **Phase 2** | Authentication & Database | Set up Express, MongoDB Atlas, User/CreditHistory schemas, JWT, bcryptjs, Google OAuth |
| **Phase 3** | Dashboard & Image Upload | Build Dashboard, drag-and-drop upload component, and Before/After slider |
| **Phase 4** | AI Image Processing | Integrate ClearBackdrop API (Remove BG) and image resize, compress, filter, convert endpoints |
| **Phase 5** | Cloudinary Integration | Store original & processed images in Cloudinary; build `/projects` history & delete flow |
| **Phase 6** | Credit Management | Implement atomic credit deduction, refund on failure, and `CreditHistory` logging |
| **Phase 7** | Razorpay Integration | Build `/pricing`, order creation, signature verification, webhook, and transaction history |
| **Phase 8** | Testing & Security | Add rate limiting, file validation, CORS hardening, and end-to-end flow testing |
| **Phase 9** | Deployment | Deploy frontend to Vercel, backend to Render, and configure production environment variables |

---

## 13. Acceptance Criteria

- **Authentication:** Users can sign up with email/password or Google OAuth and automatically receive 20 free credits.
- **Image Processing:** All 5 tools (`remove-bg`, `resize`, `compress`, `filter`, `convert`) process valid images, store results in Cloudinary, save a `Project` record, and return a Before/After preview.
- **Credit System:** Operations deduct the exact configured credits atomically; insufficient credits return `402` and block processing; failed external API calls automatically refund credits.
- **Payments:** Users can purchase any of the 3 packages via Razorpay; signature verification and webhooks credit the account **exactly once** and log a `Transaction`.
- **Projects:** Users can view, download, and delete only their own projects on `/projects`.

---

## 14. Future Enhancements

- **AI Image Generation:** Text-to-image generation using diffusion models.
- **AI Image Upscaling:** 2x/4x super-resolution enhancement.
- **AI Object Removal & Inpainting:** Brush-based object removal and generative fill.
- **AI Style Transfer:** Apply artistic styles to uploaded photos.
- **Batch Image Processing:** Upload and process multiple images simultaneously.
- **Subscription Plans:** Monthly/annual recurring plans with rollover credits.
- **Admin Dashboard:** Analytics, user management, and dynamic pricing controls.
- **Team Collaboration:** Shared workspaces and pooled team credits.

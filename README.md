<div align="center">

# TALAPALA PARTHA SARATHI — Developer Portfolio

**Software Developer · Python Developer · AI/ML Enthusiast**

*A production-grade personal engineering portfolio combining a responsive React & Tailwind CSS frontend, an interactive academic & certificate document viewer, live GitHub showcase, and an integration-ready FastAPI + PostgreSQL backend.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?style=flat-square&logo=framer&logoColor=fff)](https://www.framer.com/motion/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.135-009688?style=flat-square&logo=fastapi&logoColor=fff)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=flat-square&logo=postgresql&logoColor=fff)](https://www.postgresql.org/)

</div>

---

## Quick Links & Endpoints

| Surface | URL / Location | Purpose |
| :--- | :--- | :--- |
| **Live Portfolio (Firebase Hosting)** | [`parthasarathi-portfolio-2026.web.app`](https://parthasarathi-portfolio-2026.web.app) | Production live website for recruiters & companies |
| **GitHub Repository** | [`github.com/parthasarathit5/PersonalSIte`](https://github.com/parthasarathit5/PersonalSIte) | Complete frontend, backend & deployment config |
| **Frontend (Local Dev)** | `http://localhost:5173` | React SPA portfolio dashboard |
| **Backend API Root (Local)** | `http://127.0.0.1:8000/` | FastAPI service metadata |
| **API Interactive Docs** | `http://127.0.0.1:8000/docs` | Swagger UI to test API endpoints live |
| **Database & Health Status** | `http://127.0.0.1:8000/api/v1/health` | Live DB dialect, tables & `contact_messages` count |
| **Firebase & Vercel Configs** | [`firebase.json`](./firebase.json) · [`vercel.json`](./vercel.json) | Hosting & SPA rewrite configurations |

> **Note:** When deployed to Vercel, the static React frontend runs on your `.vercel.app` domain. To persist contact form submissions in production, connect `VITE_API_BASE_URL` to a hosted FastAPI + PostgreSQL instance (e.g., Render/Railway + Neon/Supabase) or configure `VITE_FORMSPREE_ENDPOINT`.

---

## Profile Overview

- **Candidate**: TALAPALA PARTHA SARATHI (Chennai, India) · Mobile: `+91 7780383832` · Email: `talapalaparthasarathi9@gmail.com`
- **Education**: **B.Tech in Artificial Intelligence & Machine Learning** at Saveetha Institute of Medical and Technical Sciences (SIMATS), Expected **2027** (CGPA: **8.41**) · Class XII: **Narayana Junior College (91%)** · Class X: **Macca High School (100%)**
- **Experience**: **9 months** internship at **Spark AI Edutech Solutions** (*Python Developer / AI-ML Intern*)
- **Flagship Project**: **LifeLedger AI** — Intelligent Personal Finance Management System combining Flutter, Django, PostgreSQL, Supabase, and ML pipelines (`TF-IDF + Random Forest`, `Isolation Forest` anomaly detection, and behavioral mood/impulse analysis)

---

## System Architecture

```mermaid
flowchart LR
    U[Recruiter / Visitor Browser] --> FE[React + Vite SPA\nTailwind CSS & Framer Motion]
    FE -->|Public REST| GH[GitHub REST API\nparthasarathit5]
    FE -->|Static Assets| DOCS[Public Vault\nresume.pdf & documents/]
    FE -->|POST /api/v1/contact| BE[FastAPI Backend\nREST + Pydantic]
    BE -->|SQLAlchemy ORM| DB[(PostgreSQL 17 / SQLite\ncontact_messages)]
```

### Repository Structure

```text
PersonalSite/
├── frontend/
│   ├── public/
│   │   ├── documents/             # School (10th), Inter (12th), Degree & Certs (auto-detected)
│   │   ├── images/                # Optional profile & certificate image assets
│   │   ├── favicon.svg            # Brand monogram SVG icon
│   │   └── resume.pdf             # Official PDF resume for inline preview & download
│   ├── src/
│   │   ├── components/            # Navbar, Footer, ProjectModal, ResumeModal, DocumentModal, BrandIcons
│   │   ├── data/                  # Centralized profile, skills, experience, projects & education config
│   │   ├── hooks/                 # useTheme, useActiveSection, useScrollPosition
│   │   ├── pages/                 # HomePage, ProjectDetailPage (/projects/:slug), NotFoundPage (*)
│   │   ├── sections/              # Hero, About, Skills, Experience, Projects, Education, Certs, GitHub, Resume, Contact
│   │   ├── services/              # API client, document resolver & GitHub API integration with fallback
│   │   ├── styles/                # Tailwind v4 design tokens, glassmorphism & @media print styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html                 # SEO, Open Graph, Twitter Card & JSON-LD Person schema
│   ├── package.json
│   └── vite.config.js
├── backend/
│   └── fastapi/
│       ├── app/
│       │   ├── config.py          # Environment loader & CORS configuration
│       │   ├── database.py        # SQLAlchemy engine & session lifecycle
│       │   ├── main.py            # FastAPI endpoints & lifespan schema initialization
│       │   ├── models.py          # ContactMessage ORM table definition
│       │   └── schemas.py         # Pydantic request/response validation schemas
│       ├── .env.example
│       └── requirements.txt
├── .env.example
├── .gitignore
├── vercel.json
└── README.md
```

---

## Key Engineering Features

- **Modern Dark & Light Theme**: Defaults to deep obsidian/charcoal with electric blue and violet accents, persisted via `localStorage` with `prefers-reduced-motion` accessibility support.
- **Interactive Project Showcase**: Flagship **LifeLedger AI** card featuring ML pipeline architecture, technology filter pills (`Python`, `Django`, `Machine Learning`, `PostgreSQL`, `Flutter`, `Scikit-learn`), quick-view modal, and dedicated `/projects/:slug` case study pages.
- **Academic & Certificate Document Viewer**: Automatically detects uploaded PDFs/images in `frontend/public/documents/` and renders inline previews, fullscreen viewer, direct download, and **Print Neat Copy** directly on the main dashboard.
- **Print-Ready Portfolio Mode**: Includes dedicated `@media print` CSS rules and a **Print Neat Portfolio Summary** action for clean recruiter exports.
- **Live GitHub Showcase**: Fetches public profile and repositories from GitHub with `sessionStorage` caching and resilient rate-limit/offline fallback.
- **Validated Contact Pipeline**: Client-side validation paired with FastAPI (`POST /api/v1/contact`) or Formspree, plus transparent configuration status and message-copy fallback when running frontend-only.

---

## Academic & Certificate Document Setup

Drop your PDF or image files (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`) into [`frontend/public/documents/`](./frontend/public/documents/README.txt) using these filenames so recruiters can view and print them directly from your main dashboard:

| Record | Supported Filenames | Dashboard Section |
| :--- | :--- | :--- |
| **School (10th)** | `10th.pdf`, `10th.png`, `10th.jpg` | Education |
| **Intermediate (12th)** | `12th.pdf`, `12th.png`, `12th.jpg` | Education |
| **Degree (B.Tech)** | `degree.pdf`, `degree.png`, `degree.jpg` | Education |
| **Oracle Java Certification** | `oracle-java.pdf`, `oracle-java.png`, `oracle-java.jpg` | Certifications |
| **SQL Certification** | `sql-certificate.pdf`, `sql-certificate.png`, `sql-certificate.jpg` | Certifications |
| **Leadership Excellence Award** | `leadership-award.pdf`, `leadership-award.png`, `leadership-award.jpg` | Certifications |

Place your resume PDF at `frontend/public/resume.pdf` to enable inline PDF preview and one-click download across the Navbar, Hero, and Resume sections.

---

## Backend API & Database Reference

### Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Service metadata & documentation routes |
| `GET` | `/api/v1/health` | Public | DB connectivity check, dialect, table list & message count |
| `POST` | `/api/v1/contact` | Public | Validates and stores contact form inquiries |
| `GET` | `/api/v1/contact` | `X-Admin-Key` | Lists stored contact messages (up to 100, newest first) |

### Database Schema (`contact_messages`)

| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `Integer` | Primary key, indexed |
| `name` | `String(120)` | Not null |
| `email` | `String(255)` | Not null, validated |
| `subject` | `String(200)` | Not null |
| `message` | `Text` | Not null |
| `created_at` | `DateTime(tz)` | UTC timestamp default |

---

## Environment Configuration

### Frontend (`frontend/.env.local`)
Copy [`.env.example`](./.env.example) to `frontend/.env.local`:

| Variable | Description |
| :--- | :--- |
| `VITE_CONTACT_EMAIL` | Public contact email displayed in Hero, Contact section & Copy button |
| `VITE_LINKEDIN_URL` | LinkedIn profile URL |
| `VITE_LIFELEDGER_LIVE_URL` | Optional live demo URL for LifeLedger AI |
| `VITE_API_BASE_URL` | FastAPI backend URL (e.g., `http://127.0.0.1:8000`) |
| `VITE_FORMSPREE_ENDPOINT` | Optional Formspree endpoint for serverless contact delivery |
| `VITE_SITE_URL` | Canonical production URL |

### Backend (`backend/fastapi/.env`)
Copy [`backend/fastapi/.env.example`](./backend/fastapi/.env.example) to `backend/fastapi/.env`:

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | `postgresql+psycopg2://postgres:PASSWORD@localhost:5432/portfolio_db` (defaults to local `sqlite:///./portfolio.db` if omitted) |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins (e.g., `http://localhost:5173,https://your-site.vercel.app`) |
| `ADMIN_API_KEY` | Secret key required via `X-Admin-Key` header on `GET /api/v1/contact` |

---

## Local Development

### 1. Start the Frontend
```powershell
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`**.

### 2. Start the FastAPI Backend
```powershell
cd backend/fastapi
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
- Swagger UI: **`http://127.0.0.1:8000/docs`**
- Database & Health Check: **`http://127.0.0.1:8000/api/v1/health`**

### 3. Production Lint & Build Verification
```powershell
cd frontend
npm run lint
npm run build
npm run preview
```

---

## Deployment (Vercel + Backend)

### Frontend on Vercel
1. Open [vercel.com/new](https://vercel.com/new) and import `parthasarathit5/PersonalSIte`.
2. Keep Root Directory as **`.`** — [`vercel.json`](./vercel.json) builds `frontend/` and configures SPA fallback rewrites + security headers automatically.
3. Add optional `VITE_*` variables in **Project Settings → Environment Variables**.
4. Deploy — every future `git push` to `main` redeploys automatically.

### Backend & PostgreSQL (Optional Production Persistence)
Deploy `backend/fastapi/` to a Python hosting platform (e.g., **Render** or **Railway**) with a managed **PostgreSQL** database (e.g., **Neon**, **Supabase**, or **Render Postgres**), set `DATABASE_URL`, `ALLOWED_ORIGINS`, and `ADMIN_API_KEY`, and set `VITE_API_BASE_URL` in Vercel to connect them.

---

<div align="center">
  <sub>Built by <strong>TALAPALA PARTHA SARATHI</strong> · Source available on <a href="https://github.com/parthasarathit5/PersonalSIte">GitHub</a></sub>
</div>

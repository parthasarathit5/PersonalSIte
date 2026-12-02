# T. Partha Sarathi — Developer Portfolio

Production-quality personal developer portfolio for **T. Partha Sarathi** (*Software Developer | Python Developer | AI/ML Enthusiast*), built with React, Tailwind CSS, Framer Motion, React Router, and an integration-ready FastAPI + PostgreSQL backend.

---

## Project Structure

```text
PersonalSite/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── images/                # Place profile or certificate images here
│   │   └── resume.pdf             # Drop your actual PDF resume here
│   ├── src/
│   │   ├── assets/
│   │   ├── components/            # Navbar, Footer, Modals, ProjectVisual, Reveal
│   │   ├── data/                  # Centralized profile, skills, experience, projects, education
│   │   ├── hooks/                 # Theme, scroll position, active section observer
│   │   ├── pages/                 # HomePage, ProjectDetailPage, NotFoundPage
│   │   ├── sections/              # Hero, About, Skills, Experience, Projects, Education, etc.
│   │   ├── services/              # API client & GitHub public API showcase with fallback
│   │   ├── styles/                # Tailwind CSS v4 & dark/light theme design tokens
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html                 # SEO & Open Graph metadata + JSON-LD schema
│   ├── package.json
│   └── vite.config.js
├── backend/
│   └── fastapi/
│       ├── app/
│       │   ├── config.py
│       │   ├── database.py
│       │   ├── main.py
│       │   ├── models.py
│       │   └── schemas.py
│       ├── .env.example
│       └── requirements.txt
├── .env.example
├── .gitignore
├── vercel.json
└── README.md
```

---

## Key Features

- **Dark & Light Theme**: Defaults to dark obsidian/charcoal with electric blue and violet accents; persisted in `localStorage`.
- **Interactive Project Showcase**: Flagship **LifeLedger AI** card with ML architecture breakdown, technology filtering, quick-view modal, and dedicated `/projects/:slug` case study routes.
- **GitHub Live Integration**: Fetches public profile and repositories from `https://api.github.com/users/parthasarathit5` with session caching and graceful rate-limit fallback.
- **Resume Support**: Automatically detects `/resume.pdf` when placed in `frontend/public/resume.pdf` to enable inline PDF preview and direct download without bundling fabricated files.
- **Validated Contact Form**: Client-side input validation with FastAPI (`POST /api/v1/contact`) or Formspree support, plus honest unconfigured guidance when running frontend-only.
- **Accessibility & Performance**: Keyboard navigation, skip-to-content link, `prefers-reduced-motion` support, semantic landmarks, SEO + Open Graph metadata, and custom 404 route.

---

## Customization Guide

All portfolio details live in centralized data files and environment variables:

1. **Profile, Email & Social URLs**: Edit `frontend/src/data/profile.js` or set variables in `frontend/.env.local`.
2. **Internship Dates**: Update `period` in `frontend/src/data/experience.js` once exact dates are finalized.
3. **Projects & Links**: Update `githubUrl` / `liveUrl` in `frontend/src/data/projects.js`.
4. **Certificates**: Drop certificate images into `frontend/public/images/` and update `imageUrl` / `credentialUrl` in `frontend/src/data/education.js`.
5. **Resume PDF**: Place your PDF at `frontend/public/resume.pdf`.

---

## Environment Variables

Copy `.env.example` to `frontend/.env.local` for frontend configuration:

| Variable | Description |
| :--- | :--- |
| `VITE_CONTACT_EMAIL` | Direct email shown in Hero, Contact section, and Copy Email button |
| `VITE_LINKEDIN_URL` | Your LinkedIn profile URL |
| `VITE_LIFELEDGER_LIVE_URL` | Live deployment URL for LifeLedger AI |
| `VITE_API_BASE_URL` | FastAPI backend base URL (e.g. `http://localhost:8000`) |
| `VITE_FORMSPREE_ENDPOINT` | Optional Formspree endpoint if deploying without FastAPI |
| `VITE_SITE_URL` | Canonical production URL |

Backend variables (`backend/fastapi/.env`):

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string (`postgresql+psycopg://...`) |
| `ALLOWED_ORIGINS` | Comma-separated allowed CORS origins |
| `ADMIN_API_KEY` | Secret header key (`X-Admin-Key`) for `GET /api/v1/contact` |

---

## Local Development

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

### 2. Optional FastAPI Backend (PostgreSQL)

```bash
cd backend/fastapi
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Interactive API docs will be available at `http://localhost:8000/docs`.

---

## Production Build

```bash
cd frontend
npm run lint
npm run build
npm run preview
```

---

## Deploying to Vercel

This repository includes a root [`vercel.json`](./vercel.json) configured to build `frontend/` and handle SPA client-side routing (`rewrites` to `/index.html`).

### Option A: Vercel Dashboard (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep the root directory as `.` (Vercel reads `vercel.json` automatically) or set Root Directory to `frontend` with Vite framework preset.
4. Add any optional `VITE_*` environment variables in Project Settings -> Environment Variables.
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

---

## Publishing to GitHub

```bash
git init
git add .
git commit -m "feat: initial production portfolio for T. Partha Sarathi"
git branch -M main
git remote add origin https://github.com/parthasarathit5/<your-repo-name>.git
git push -u origin main
```


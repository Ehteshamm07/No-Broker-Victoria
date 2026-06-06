# NoBroker Victoria

A brokerage-free property listing app for Victoria, Australia. Users sign in,
list rental properties, and search live listings by city and budget. Built for
BUS4012 Assignment 3.

**Stack**

- **Frontend:** React (Vite)
- **Backend:** Python (Flask) — deployed as a Vercel serverless function
- **Database & Auth:** Supabase
- **Hosting:** Vercel

---

## Architecture at a glance

```
Browser (React)
   │  signs in with Supabase Auth (anon key — public-safe)
   │  sends the user's access token (JWT) with every API call
   ▼
/api/* (Python / Flask on Vercel)
   │  verifies the JWT, then talks to the database
   │  uses the service_role key (SECRET — server only)
   ▼
Supabase (Postgres + Auth)
```

**Why this is secure**

- The browser only ever holds the **anon/publishable key**, which is public by
  design and limited by Row Level Security.
- The powerful **service_role key** lives only in the backend's environment
  variables and never reaches the browser.
- The Python backend **verifies the user's token** before any read or write.
- Direct writes from the browser to the database are blocked by RLS — all
  writes go through the authenticated backend.

---

## Project structure

```
nobroker-victoria/
├── api/
│   └── index.py            # Flask backend (Vercel Python function)
├── src/
│   ├── components/         # React screens (Auth, Home, Post, Find, Confirm, Toast)
│   ├── context/            # AuthContext (Supabase Auth)
│   ├── lib/                # supabase client + API helper
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── supabase/
│   └── schema.sql          # table + RLS + seed data
├── index.html
├── package.json
├── vite.config.js
├── requirements.txt        # Python deps
├── vercel.json             # routing: /api -> Python, else -> SPA
├── .env.example
└── .gitignore
```

---

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of
   `supabase/schema.sql`, and **Run**. This creates the `properties` table,
   enables RLS, and seeds sample listings.
3. Go to **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key
   - **service_role** key (keep this secret)
4. (Email logins) Under **Authentication → Providers → Email**, you may turn
   **off** "Confirm email" during development so new sign-ups can log in
   immediately.

## 2. Run locally

You need Node.js and the Vercel CLI (`npm i -g vercel`). The CLI serves the
React app and the Python function together on one origin.

```bash
# install frontend deps
npm install

# copy env template and fill in your real keys
cp .env.example .env

# run frontend + Python function together
vercel dev
```

Open the URL the CLI prints (usually http://localhost:3000).

> Prefer plain Vite? Run `npm run dev` and a separate Flask server
> (`pip install -r requirements.txt` then `python api/index.py`), and
> uncomment the proxy block in `vite.config.js`.

## 3. Deploy to Vercel

1. Push this project to **GitHub** (see below).
2. On Vercel, **Add New → Project** and import the repo. Framework preset:
   **Vite**. Vercel auto-detects the Python function in `/api`.
3. Add **Environment Variables** (Project → Settings → Environment Variables):

   | Name                        | Value                  | Notes               |
   | --------------------------- | ---------------------- | ------------------- |
   | `VITE_SUPABASE_URL`         | your project URL       | exposed to browser  |
   | `VITE_SUPABASE_ANON_KEY`    | anon public key        | exposed to browser  |
   | `SUPABASE_URL`              | your project URL       | server only         |
   | `SUPABASE_SERVICE_ROLE_KEY` | service_role key       | **secret, server**  |

4. **Deploy.** Your live URL appears when the build finishes.

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "NoBroker Victoria: React + Python + Supabase"
git branch -M main
git remote add origin https://github.com/<your-username>/nobroker-victoria.git
git push -u origin main
```

The `.gitignore` keeps `.env`, `node_modules/`, and build output out of the
repo, so your secrets are never committed.

---

## How each assignment requirement is met

- **React frontend** — `src/` (Vite + React).
- **Python backend** — `api/index.py` (Flask) handles all data access.
- **Supabase stores & retrieves user data** — the `properties` table; posting
  writes a row, searching reads rows back.
- **All screens functional** — Auth → Home → Post / Find → Confirmation.
- **Secure credentials** — keys are environment variables; the service_role
  key is backend-only; `.gitignore` excludes `.env`.
- **GitHub** — committed with a `.gitignore`.

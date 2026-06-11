# TaskFlow — Full Stack Task Manager

A full-stack task management app built with React + Node.js/Express + SQLite. JWT authentication, full CRUD, filter/search, and one-click deploy.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT + bcryptjs |
| Deploy | Railway (API) + Vercel (UI) |

## Features

- ✅ JWT authentication (register / login / logout)
- ✅ Create, edit, delete tasks
- ✅ Status: Todo → In Progress → Done (click to cycle)
- ✅ Priority levels: Low / Medium / High
- ✅ Due dates with overdue highlighting
- ✅ Filter by status, search by title/description
- ✅ Progress bar with completion percentage
- ✅ Fully responsive (mobile-first)

## Local Setup

### Prerequisites
- Node.js 18+

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager

# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure environment

```bash
# server/.env (already has defaults, change JWT_SECRET in prod)
cp server/.env.example server/.env
```

### 3. Run locally

```bash
# Terminal 1 — Backend
cd server
npm run dev
# Runs on http://localhost:5000

# Terminal 2 — Frontend
cd client
npm run dev
# Runs on http://localhost:5173
```

## API Endpoints

### Auth
```
POST /api/auth/register   { username, email, password }
POST /api/auth/login      { email, password }
GET  /api/auth/me         → current user (requires Bearer token)
```

### Tasks (all require Authorization: Bearer <token>)
```
GET    /api/tasks              → all tasks (supports ?status=&search=)
GET    /api/tasks/stats        → { total, todo, in_progress, done }
POST   /api/tasks              { title, description?, status?, priority?, due_date? }
PUT    /api/tasks/:id          { title?, description?, status?, priority?, due_date? }
DELETE /api/tasks/:id
```

## Deploy

### Backend → Railway

1. Push `server/` folder to a GitHub repo
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Select your repo, set root directory to `server`
4. Add environment variables:
   ```
   JWT_SECRET=<strong_random_string>
   PORT=5000
   NODE_ENV=production
   CLIENT_URL=https://your-vercel-app.vercel.app
   ```
5. Copy your Railway URL: `https://your-app.railway.app`

### Frontend → Vercel

1. Update `client/.env.production`:
   ```
   VITE_API_URL=https://your-app.railway.app
   ```
2. Push `client/` to GitHub
3. Go to [vercel.com](https://vercel.com) → New Project → Import
4. Set root directory to `client`
5. Add env variable: `VITE_API_URL=https://your-app.railway.app`
6. Deploy

## Project Structure

```
task-manager/
├── server/
│   ├── db/
│   │   └── setup.js          ← SQLite init + schema
│   ├── middleware/
│   │   └── auth.js           ← JWT verification
│   ├── routes/
│   │   ├── auth.js           ← register, login, /me
│   │   └── tasks.js          ← CRUD + stats + search
│   ├── index.js              ← Express app entry
│   ├── .env
│   └── package.json
└── client/
    ├── src/
    │   ├── api/
    │   │   └── axios.js      ← Axios + JWT interceptor
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── StatsBar.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── DashboardPage.jsx
    │   └── App.jsx
    └── package.json
```

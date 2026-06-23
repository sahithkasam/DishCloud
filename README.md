# DishCloud

A full stack dish management dashboard. You can view all dishes, toggle their published status, and see updates in real time even if the change was made directly from the backend.

## What it does

- Lists all dishes with their image, name, and published/unpublished status
- Click a button to publish or unpublish any dish — updates the database instantly
- Real-time sync using Socket.io — if someone changes a dish status directly in the backend, the dashboard updates automatically without refreshing

## Tech stack

**Backend**
- Node.js + Express
- SQLite (via better-sqlite3)
- Socket.io

**Frontend**
- React (Vite)
- Socket.io-client

## Getting started

You'll need Node.js installed. Clone the repo and follow the steps below.

### 1. Start the backend

```bash
cd backend
npm install
npm start
```

Runs on `http://localhost:4000`. The database is created and seeded automatically on first run.

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dishes` | Get all dishes |
| PATCH | `/api/dishes/:id/toggle` | Toggle published status |

## Real-time updates

Socket.io broadcasts a `dish:updated` event whenever a dish is toggled. The frontend listens for this and updates the UI without needing a page refresh. This works even if the toggle happens directly via the API (not from the dashboard).

## Project structure

```
DishCloud/
├── backend/
│   ├── db/
│   │   ├── database.js   # SQLite setup
│   │   └── seed.js       # Initial dish data
│   ├── routes/
│   │   └── dishes.js     # API routes
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   └── DishCard.jsx
        └── App.jsx
```

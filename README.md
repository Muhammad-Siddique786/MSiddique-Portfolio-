# Muhammad Siddique - MERN Portfolio

React (Vite) frontend + Node/Express + MongoDB backend (contact form).

## Run locally
1. Backend:  cd server && npm install && cp .env.example .env  (MONGODB_URI daalein) && npm run dev
2. Frontend: cd client && npm install && npm run dev   -> http://localhost:5173

## Apna content badalna
Sirf `client/src/data.js` edit karein (email, links, experience, projects).

## Deploy
- Backend -> Render (root: server, build: npm install, start: npm start). Env: MONGODB_URI, CLIENT_ORIGIN (Vercel URL)
- Frontend -> Vercel (root: client). Env: VITE_API_URL = Render URL
- Database -> MongoDB Atlas (free cluster)

# FUTURE_FS_02 — Mini CRM
Full-stack Task 2 starter: HTML/CSS/JS frontend, Express/Node API, MongoDB persistence.

## Features
Admin login (bcrypt + JWT), lead create/list/update/delete, status workflow (New / Contacted / Converted), notes and follow-ups, search/filter, basic security middleware.

## Run locally
1. Install Node.js 20+ and MongoDB (local or Atlas).
2. `cd backend && npm install`
3. Copy `.env.example` to `.env`; set a long unique `JWT_SECRET`, `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
4. `npm run dev`
5. Open http://localhost:5000

The first start creates the configured admin account if it does not exist. Never commit `.env` or share admin credentials.

## API
`POST /api/auth/login`; authenticated endpoints: `GET/POST /api/leads`, `PATCH/DELETE /api/leads/:id`, `POST /api/leads/:id/notes`.
For deployment, host the Node app on a Node-compatible service and use MongoDB Atlas. Configure environment variables in the host dashboard. This ZIP is source code; it is not deployed yet.

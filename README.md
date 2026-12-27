# Mini Admin Dashboard

Admin dashboard with user and project management, JWT auth and two roles (admin, user).

- `backend/`: Express, TypeScript, MongoDB (Mongoose)
- `frontend/`: Next.js (App Router), Tailwind CSS, Radix UI

## Requirements

- Node.js 20 or newer
- MongoDB

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed   # optional demo data
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `PORT` | API port, default 5000 |
| `MONGODB_URI` | MongoDB connection string |
| `CLIENT_URL` | Frontend origin allowed by CORS |
| `JWT_SECRET` | Signs access tokens. Required. |
| `JWT_REFRESH_SECRET` | Signs refresh tokens. Required, and different from `JWT_SECRET`. |
| `JWT_EXPIRES_IN` | Access token lifetime, default `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token lifetime, default `7d` |
| `NODE_ENV` | `production` turns on secure, cross-site cookies |

The server will not start without both JWT secrets.

`npm run seed` deletes all users and projects, then inserts demo data. It refuses to run when `NODE_ENV=production`. Demo logins:

- Admin: `admin@example.com` / `Admin@1234`
- User: `alice@example.com` / `User@1234`

## Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

`NEXT_PUBLIC_API_URL` is the backend URL, default `http://localhost:5000/api`.

## API

All routes are under `/api`.

| Route | Access |
| --- | --- |
| `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh` | public |
| `POST /auth/logout`, `GET /auth/me` | signed in |
| `GET /users`, `POST /users`, `DELETE /users/:id`, `PATCH /users/:id/role` | admin |
| `GET /users/:id`, `PUT /users/:id`, `PATCH /users/:id/password` | admin or the user themselves |
| `GET /dashboard/stats` | admin |
| `GET /projects`, `GET /projects/:id` | admin sees all, users see assigned projects |
| `POST /projects`, `PUT /projects/:id`, `DELETE /projects/:id`, `PATCH /projects/:id/assign` | admin |
| `PATCH /projects/:id/status` | admin or an assignee |

## Auth notes

- Login returns a short-lived access token and sets an httpOnly refresh cookie scoped to `/api/auth`.
- The frontend keeps the access token in `localStorage` and sends it as a Bearer header, so the frontend and API can run on different domains.
- Logout and password change bump the user's `tokenVersion`, which invalidates existing refresh tokens. An access token already issued stays valid until it expires, so keep `JWT_EXPIRES_IN` short.
- Auth routes are limited to 15 requests per 15 minutes per IP; other routes to 200.

## Checks

Run these in `backend/` and in `frontend/`:

```bash
npm run verify   # typecheck, lint, knip (unused code), arch (import rules); the backend also runs its tests
npm run build
```

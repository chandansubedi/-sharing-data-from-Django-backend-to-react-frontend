# Django + React — Authentication demo

Overview

This project demonstrates a minimal integration between a Django backend (DRF) and a React frontend using JWT token authentication (access + refresh). The backend exposes simple APIs for login, logout and fetching the current user. The React app stores the access and refresh tokens in localStorage under `accessToken` and `refreshToken`, and uses them to call protected endpoints.

Key features        

- Django REST Framework backend with token (JWT) access + refresh.
- Login (obtain access + refresh), logout (revoke refresh), and a `user/` endpoint to get the authenticated user's info.
- React frontend that: stores tokens in localStorage, includes the access token in Authorization headers, and supports login and logout flows.

Endpoints used in the frontend (examples)

- GET /accounts/user/ — returns current user info (protected)
- POST /accounts/logout/ — expects `{ refresh: <refreshToken> }` to revoke logout
- (typical) POST /accounts/token/ — obtain access + refresh tokens (username/password)

Notes / assumptions

- The frontend expects the backend at `http://127.0.0.1:8000`. Update API URLs in the frontend if your backend runs elsewhere.
- Tokens are saved in localStorage keys `accessToken` and `refreshToken`.

Quick start — Backend (basic)

Open a bash shell in the repo root and run:

```bash
# create virtual env first
# activate virtualenv (adjust path if different)
source env/Scripts/activate

# install (if you have requirements.txt)
pip install -r requirements.txt

# run migrations and start server
python backend/manage.py migrate
python backend/manage.py runserver
```

Quick start — Frontend

```bash
cd frontend
npm install
npm run dev
```

How logout is handled (frontend)

- Frontend posts the `refreshToken` to `/accounts/logout/` to invalidate the refresh token on the server.
- Regardless of the response, the app should clear both `accessToken` and `refreshToken` from localStorage and update UI state so the user is signed out locally.

## Clone, production notes & contributing

Clone the repo and run locally:

```bash
# replace <repo-url> with your repository URL
git clone <repo-url>
cd <repo-folder>
# backend
source env/Scripts/activate
pip install -r requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver
# frontend (in a separate terminal)
cd frontend
npm install
npm run dev
```

Simple production tips

- Build the frontend: `npm run build` and serve the `dist`/`build` with a static server, CDN or via Django `collectstatic`.
- Use a production database (Postgres/MySQL), not SQLite.
- Set `DEBUG = False`, configure `ALLOWED_HOSTS`, HTTPS, and proper CORS settings.
- For better security, prefer storing tokens in secure HttpOnly cookies and enable CSRF protection rather than storing JWTs in localStorage.

Report issues & continue work

- Open issues on the repository (include steps to reproduce, expected vs actual behavior, and relevant logs).
- Useful next work items: move tokens to HttpOnly cookies, add refresh-on-401, add server-side token revocation, write unit/integration tests, and add CI.



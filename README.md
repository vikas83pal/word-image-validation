# Word Image Validation Interface

A full-stack demo for crowd-sourced validation of OCR-generated text vs. its original image.
Built with **React (Vite)** on the frontend and **Node.js + Express + SQLite** on the backend.

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env   # (optional: adjust secrets/paths)
npm install
npm run seed           # creates SQLite DB and seeds sample data
npm start              # starts API on http://localhost:5000
```

### 2) Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev            # dev server on http://localhost:5173
```
The frontend expects the backend at `http://localhost:5000`. You can change this in `frontend/src/api.js` via `VITE_API_URL`.

---

## Objective
Enable crowd-sourced validation of OCR text against word images with high efficiency and multi-user support.

## Core Features Implemented
- Auth: **Login, Register, Forgot Password (mock)**.
- Dashboard shows one **image of a word**, its **Unicode text**, and **three actions**: _Correct_, _Wrong_, _Skip_.
- **Never show the same word twice to the same user** (enforced by DB unique constraint on responses and query to fetch unseen words).
- **Responses stored**: (user_id, word_id, response, timestamp).
- Multiple users can validate **in parallel** (unique constraint is per-user per-word; many users can validate the same word).
- **Admin Panel**: upload words (via seed + simple upload endpoint), view total submissions and per-user stats.
- **Scalability**: API pagination endpoints, lazy fetch on dashboard, and efficient SQL queries. SQLite is used for demo; swap for Postgres/MySQL for millions of rows.

## Assumptions
1. **Word Storage & Assignment**
   - Each word has: `id`, `unicode_text`, `image_path`, `created_at`.
   - Users can see any word **they have not yet validated**. We choose `ORDER BY RANDOM() LIMIT 1` for simplicity; for very large datasets use a pre-shuffled id bucket or "id > last_seen_id" pagination.
   - **Never see the same word twice**: enforced by `UNIQUE(user_id, word_id)` on `responses`. The "next-word" query excludes words the user has already validated.

2. **Sessions**
   - **JWT-based** authentication. Token returned on login/register and stored in `localStorage` on the client. Token is validated on each protected API call.
   - Passwords hashed via `bcrypt`.
   - "Forgot Password" is a **mock** that always returns success (email delivery out-of-scope for this demo).

3. **Database Schema**
   - **users**(id, name, email [unique], password_hash, role ["user"|"admin"], created_at)
   - **words**(id, unicode_text, image_path, created_at)
   - **responses**(id, user_id, word_id, response ["correct"|"wrong"|"skip"], created_at, **UNIQUE(user_id, word_id)**)
   - **Indexes** on `responses(user_id)`, `responses(word_id)` for performance.

4. **Performance Notes**
   - Switch SQLite to Postgres/MySQL for **millions** of words.
   - Use cursor-based pagination (`/api/admin/words?after_id=...&limit=...`) and batch APIs for admin uploads.
   - Use **CDN/object storage** for images (e.g., S3) and store URLs in `image_path`.
   - The demo includes small sample images seeded locally.

5. **Admin Upload**
   - For the demo, run `npm run seed` to add sample words & images.
   - Admin endpoint `/api/admin/upload` accepts JSON array: `[{"unicode_text":"...", "image_path":"words/xxx.png"}]`. Images must already exist in `backend/static/words/`.

---

## API (selected)
- `POST /api/auth/register` → {name, email, password}
- `POST /api/auth/login` → {email, password}
- `POST /api/auth/forgot` → {email} (mock)
- `GET  /api/words/next` (auth) → one unseen word for current user
- `POST /api/responses` (auth) → {word_id, response} where response ∈ ["correct","wrong","skip"]
- `GET  /api/admin/stats` (admin) → totals and per-user summary
- `POST /api/admin/upload` (admin) → upload JSON list of words

---

## Folder Structure
```
backend/
  server.js
  db.js
  schema.sql
  package.json
  .env.example
  static/words/... (images)
  seed/
    seed.js
    words.csv
frontend/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  src/
    main.jsx
    App.jsx
    api.js
    styles.css
    components/
      Navbar.jsx
      StatsCard.jsx
    pages/
      Login.jsx
      Register.jsx
      ForgotPassword.jsx
      Dashboard.jsx
      Admin.jsx
```

---

## Design Decisions
- Kept dependencies minimal and standard (Express, JWT, bcrypt, SQLite).
- **DB-first** enforcement of "no duplicate per-user word" and **stat queries**.
- **Stateless** web tier with JWT suits horizontal scaling.
- Frontend is **responsive** with a clean, mobile-friendly layout.
- Simple error toasts and loading states for good UX.

---

## License
MIT

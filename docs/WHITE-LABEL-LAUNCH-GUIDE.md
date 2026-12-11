# White‑Label Launch Guide — Deploy This CMS as a New Church App

**Document type:** Handover / Deployment Runbook
**Audience:** Church volunteers, administrators and the person responsible for "going live"
**Assumption:** This is a **dynamic website**. An administrator signs in, publishes posts (news, events, announcements), and those posts are immediately shown to the members (end users) on the public website.

---

## 1. What this application is

This project is a complete **Church Content Management System (CMS)**. It is made of two parts:

| Part | Folder | Technology | Purpose |
| --- | --- | --- | --- |
| Frontend (what members see) | `client/` | React + Vite + Tailwind CSS + Clerk | Public website + admin dashboard |
| Backend (the engine/API) | `server/` | Node.js + Express + MongoDB + Clerk | Stores data, checks permissions, serves the API |

Supporting services:

- **MongoDB Atlas** — the database (users, posts, testimonies, contacts, transactions).
- **Clerk** — sign‑in / sign‑up and user identity.
- **Vercel** — where both the frontend and backend are hosted.

### 1.1 The dynamic "admin publishes → user sees" flow

```
Admin signs in (Clerk)
        │
        ▼
Admin opens  /admin  (protected by role = admin/editor)
        │
        ▼
Admin creates a Post  ──►  POST /api/posts   (protected: requireAuth + hasAdminAccess)
        │
        ▼
Post is saved in MongoDB with  isPublished = true
        │
        ▼
Public website calls  GET /api/posts  (public, returns only published posts)
        │
        ▼
Members read the news / events / announcements on /news and /news/:id
```

- Real‑time dynamic modules that already work end‑to‑end: **Testimonies** (submit → admin approve/reject), **Contact messages** (submit → admin reply), **Members** (roles), **Giving/Transactions**, and **Posts / news** (admin publishes → members read).

---

## 2. Prerequisites (create these accounts first)

| # | Account | Why you need it | Rough cost |
| --- | --- | --- | --- |
| 1 | **GitHub** | Store a copy of the code for your church | Free |
| 2 | **Vercel** | Host the frontend and the backend | Free tier is enough to start |
| 3 | **MongoDB Atlas** | Cloud database | Free tier (M0) is enough to start |
| 4 | **Clerk** | Login / registration | Free tier is enough to start |

Also prepare:

- The church **name**, **logo**, **primary colours**, **contact email/phone** and **address**.
- One email address that will become the **owner/first admin** of the church app.
- A computer with **Node.js 18+** and **Git** installed.

> Tip: do all of Section 3 → Section 6 locally first is optional. The fastest path to a live site is Section 3 (rebrand) → Section 4 (services) → Section 5 (env) → Section 7 (deploy).

---

## 3. Step‑by‑step: make the code your church's own (rebrand)

### Step 3.1 — Get your own copy of the code

1. Fork the repository on GitHub (or create a new empty repository for your church).
2. Clone your copy to your computer:

```bash
git clone https://github.com/<your-account>/<your-church-repo>.git
cd <your-church-repo>
```

### Step 3.2 — Replace the "owner" email everywhere

The current code contains a **hardcoded owner email** used as an emergency admin. You MUST replace it with your own church owner email, in these places:

| File | What to change |
| --- | --- |
| `client/src/hooks/useIsAdmin.js` | `const ADMIN_EMAIL = '...'` |
| `server/middleware/roleMiddleware.js` | the email used in the "fallback admin" creation and the "Emergency Backend Fallback" check |
| `server/controllers/userController.js` | the email inside `getMe` that is force‑promoted to `admin` |

Replace every occurrence of `nehimiagulufa748@gmail.com` with your church owner's email.

### Step 3.3 — Update the CORS allowed origins

In `server/index.js` the backend only accepts requests from a fixed list of websites. Replace the old URLs with **your** frontend URL:

```js
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'https://YOUR-CHURCH-FRONTEND.vercel.app'
    ],
    credentials: true
}));
```

Leave `FRONTEND_URL` support in place; you will set it in the environment variables later.

### Step 3.4 — Replace branding and text

| What | Where |
| --- | --- |
| Site name in navbar / footer | `client/src/components/Navbar.jsx`, `client/src/components/Footer.jsx` |
| Logo / cross mark | `client/src/components/CrossLogo.jsx`, files in `client/public/` |
| Hero / mission wording | `client/src/components/Hero.jsx`, `client/src/components/Mission.jsx` |
| Colours / theme | `client/src/index.css` and Tailwind classes throughout `client/src/` |
| Contact email, phone, address | `client/src/pages/ContactPage.jsx`, `client/src/components/Footer.jsx` |
| Legal pages (Privacy, Terms, Cookies) | `client/src/pages/PrivacyPolicyPage.jsx`, `TermsOfServicePage.jsx`, `CookiesPolicyPage.jsx` |

> The site is **bilingual (Amharic + English)**. All user‑facing strings live directly inside the page components in `client/src/pages/`. Search for the text you want to change and edit it there.

### Step 3.5 — Clean up leftover test code (recommended before launch)

The codebase still contains some routes that were "temporarily opened for testing". These must be locked down before a real church uses it (details in the roadmap document, Section 5). At minimum, review:

- `server/routes/testimonyRoutes.js` — status change and delete are currently public.
- `server/routes/contactRoutes.js` — reading/updating/deleting contacts is currently public.
- `server/routes/userRoutes.js` — listing users is currently public.
- `server/routes/adminRoutes.js` — stats endpoint has a duplicated open route.

---

## 4. Step‑by‑step: provision the services

### Step 4.1 — Create the MongoDB database

1. Log in to MongoDB Atlas → **Create** a free **M0** cluster.
2. **Database Access** → add a database user (remember the username + password).
3. **Network Access** → add IP address.
   - For local development add your current IP.
   - For Vercel (production), **allow access from anywhere** (`0.0.0.0/0`) because Vercel's IPs are dynamic.
4. **Connect → Drivers** → copy the connection string, e.g.
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/church_cms?retryWrites=true&w=majority`

> Note: if you skip Network Access for MongoDB Atlas, the site will "load" but all data requests will time out. This is the #1 cause of a blank/empty site.

### Step 4.2 — Create the Clerk application

1. Log in to Clerk → **Create application**. Name it after your church.
2. Copy the two keys (you'll need them in Step 5):
   - **Publishable key** — `pk_test_...` or `pk_live_...`
   - **Secret key** — `sk_test_...` or `sk_live_...`
3. Configure **email/password** or social sign‑in as you prefer.
4. You will create the **webhook** in Step 7.5 after the backend is deployed.

---

## 5. Step‑by‑step: configure environment variables

### 5.1 Backend — `server/.env`

Create the file `server/.env` with:

```bash
# Server
PORT=5000
NODE_ENV=production            # use "development" locally

# Database
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/church_cms?retryWrites=true&w=majority

# Clerk (backend)
CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx

# Frontend origin allowed by CORS
FRONTEND_URL=https://YOUR-CHURCH-FRONTEND.vercel.app

# Email (used by the contact auto‑reply - optional to start)
EMAIL_USER=your-church-email@gmail.com
EMAIL_PASS=your-app-password
```

### 5.2 Frontend — `client/.env`

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
VITE_API_BASE_URL=https://YOUR-CHURCH-BACKEND.vercel.app
```

> The frontend reads the API base URL from `client/src/config.js`, which reads `VITE_API_BASE_URL`. If this value is wrong, **every** page that loads data will appear empty. Always verify it after deployment.

---

## 6. Step‑by‑step: run and verify locally (optional but recommended)

```bash
# Terminal 1 — backend
cd server
npm install
npm run dev            # starts http://localhost:5000

# Terminal 2 — frontend
cd client
npm install
npm run dev            # starts http://localhost:5173
```

Verification checklist:

- [ ] `http://localhost:5000/api/health` returns `{ "status": "success" }`.
- [ ] The website opens at `http://localhost:5173` and the News page renders.
- [ ] You can sign in / sign up (Clerk works).
- [ ] The contact form saves a message (check MongoDB Atlas → Browse Collections → `contacts`).

---

## 7. Step‑by‑step: deploy to Vercel

> Deploy the **backend first** so you have its URL to put into the frontend.

### 7.1 Deploy the backend

1. Vercel → **Add New → Project** → import your GitHub repository.
2. **Root Directory**: `server`.
3. Framework preset: **Other** (the repo already contains `server/vercel.json`, which points Vercel at `index.js`).
4. **Environment Variables** — add all backend variables from Section 5.1 (`MONGO_URI`, `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, `CLERK_WEBHOOK_SECRET`, `FRONTEND_URL`, `EMAIL_USER`, `EMAIL_PASS`, `NODE_ENV=production`).
5. Click **Deploy**. Copy the resulting URL, e.g. `https://your-church-backend.vercel.app`.

### 7.2 Deploy the frontend

1. Vercel → **Add New → Project** → import the **same** repository again.
2. **Root Directory**: `client`.
3. Framework preset: **Vite**. Build command `npm run build`, output `dist` (the repo's `client/vercel.json` handles the SPA rewrite to `index.html`).
4. **Environment Variables** — add:
   - `VITE_CLERK_PUBLISHABLE_KEY` = your Clerk publishable key
   - `VITE_API_BASE_URL` = the backend URL from Step 7.1
5. Click **Deploy**. Copy the resulting URL, e.g. `https://your-church-frontend.vercel.app`.

### 7.3 Connect the two deployments

1. In the **backend** project → Settings → Environment Variables → set `FRONTEND_URL` to the frontend URL from Step 7.2. Redeploy.
2. In `server/index.js`, make sure your church frontend URL is also listed in the CORS `origin` array (Step 3.3). Redeploy if you changed it.

### 7.4 Smoke‑test the live site

- [ ] `https://your-church-backend.vercel.app/api/health` → success.
- [ ] `https://your-church-frontend.vercel.app` → site loads with content.
- [ ] Sign up / sign in works.
- [ ] Contact form submits successfully.

### 7.5 Configure the Clerk webhook (user sync)

The backend keeps its own copy of users in MongoDB, synced by a Clerk webhook.

1. Clerk Dashboard → **Webhooks → Add Endpoint**.
2. **Endpoint URL**: `https://your-church-backend.vercel.app/api/webhooks/clerk`
3. Subscribe to events: `user.created`, `user.updated`, `user.deleted`.
4. Copy the **Signing Secret** (`whsec_...`) → put it in the backend env as `CLERK_WEBHOOK_SECRET` → redeploy.
5. Test: create a new account on the live site, then confirm a new document appears in the MongoDB `users` collection.

### 7.6 Make yourself the administrator

Roles are stored in MongoDB (`users.role` = `member` | `editor` | `admin`).

1. Sign up on the live site with your church owner email (the one you set in Step 3.2).
2. Because of the owner fallback, that account is promoted to `admin` automatically the first time it calls `/api/users/me`.
3. Verify: open `https://your-church-frontend.vercel.app/admin` — the dashboard should load.
4. If it does **not** load: open MongoDB Atlas → `users` collection → set `role` to `"admin"` for your document, then reload.

---

## 8. The dynamic publishing workflow (admin → members)

This is the core "the admin posts, the user sees it" behaviour the church relies on.

### 8.1 Roles

| Role | Can do |
| --- | --- |
| `member` | Sign in, view content, submit testimonies, send messages, give. |
| `editor` | Everything a member can + create content/posts. |
| `admin` | Everything + manage members, approve testimonies, reply to contacts, manage roles. |

Frontend route guard: `client/src/components/AdminRoute.jsx` (uses the shared `client/src/hooks/useIsAdmin.js` hook).
Backend guard: `server/middleware/roleMiddleware.js` (`hasAdminAccess`, `isStrictlyAdmin`).

### 8.2 Where the admin goes

- Dashboard: `/admin`
- Overview stats, Testimonies, Interactions (contacts), Members management.

### 8.3 The content types the admin manages

| Content | Model | Admin action | Member sees it on |
| --- | --- | --- | --- |
| Posts (news / event / announcement / editorial) | `server/models/Post.js` | create post (API `POST /api/posts`) | `/news`, `/news/:id` |
| Testimonies | `server/models/Testimony.js` | approve / reject / delete | `/testimonies`, `/testimonies/:id` |
| Contact messages | `server/models/Contact.js` | mark read / reply / delete | (private reply) |
| Members | `server/models/User.js` | change role / activate / remove | — |
| Giving | `server/models/Transaction.js` | view history | `/offerings` |

### 8.4 Post API (the dynamic news engine)

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/posts` | Public | List **published** posts (optionally `?category=` or `?tag=`). |
| `GET` | `/api/posts/:slug` | Public | Read one post (increments view count). |
| `POST` | `/api/posts` | Admin/Editor | Create a post. Set `isPublished: true` to show it to members. |

A post is created with: `title`, `content`, `summary`, `category`, `tags`, `coverImage`, `isPublished`. The `slug` is generated automatically from the title, and `publishedAt` is set when `isPublished` is true.

### 8.5 The dynamic news pipeline is wired

The full loop is implemented:

- **Admin → Publish:** open `/admin` → **Posts** tab → fill in Title, Category, Summary, Content, optional Cover image URL and the **Publish immediately** toggle → **Publish Post**. The form calls `POST /api/posts` with the Clerk token.
- **Admin → See all posts:** the Posts tab also lists every post (including drafts) via `GET /api/posts/admin/all`.
- **Members → Read:** `/news` loads published posts from `GET /api/posts`, and `/news/:slug` loads a single article from `GET /api/posts/:slug`.

So an administrator can sign in, publish a post, and members will see it on the public news page. Setting **Publish immediately** off saves the post as a draft that members do not see.

Supporting code: `server/controllers/postController.js`, `server/routes/postRoutes.js`, `client/src/pages/Dashboard.jsx` (Posts tab), `client/src/pages/NewsPage.jsx`, `client/src/pages/NewsDetailPage.jsx`.

---

## 9. Go‑live checklist (print this)

**Accounts & services**
- [ ] GitHub repository under the church's account
- [ ] MongoDB Atlas cluster created, DB user created, Network Access configured
- [ ] Clerk application created (publishable + secret keys)
- [ ] Vercel backend deployed + env vars set
- [ ] Vercel frontend deployed + env vars set
- [ ] Clerk webhook created and `CLERK_WEBHOOK_SECRET` set

**Rebranding**
- [ ] Owner email replaced in `useIsAdmin.js`, `roleMiddleware.js`, `userController.js`
- [ ] CORS origins updated in `server/index.js`
- [ ] Church name / logo / colours / contact info replaced
- [ ] Amharic + English copy reviewed

**Functionality**
- [ ] `/api/health` returns success
- [ ] Sign‑up / sign‑in works
- [ ] Admin can reach `/admin`
- [ ] Contact form saves to DB
- [ ] Testimony submit + approve/reject works
- [ ] Posts flow to the public news page (after Section 8.5)
- [ ] Dark mode and mobile layout verified

**Security (see roadmap for detail)**
- [ ] Test‑only open routes have been protected
- [ ] The hardcoded owner email is gone
- [ ] No secrets committed to Git (only `.env` locally / Vercel env vars)

---

## 10. Troubleshooting quick table

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Site loads but all data is empty / spinner forever | Wrong `VITE_API_BASE_URL`, or MongoDB Network Access not set | Correct the env var; allow `0.0.0.0/0` in Atlas |
| "CORS policy" error in the browser console | Frontend URL not in the backend CORS list | Add it to `server/index.js` and/or set `FRONTEND_URL`, redeploy |
| New sign‑ups don't appear in MongoDB | Clerk webhook missing/wrong secret | Re‑create the webhook, update `CLERK_WEBHOOK_SECRET`, redeploy |
| Can't open `/admin` (redirected to `/news`) | Your account role isn't `admin`/`editor` | Set your email as owner (Step 3.2) or update `users.role` in Atlas |
| Works locally, fails on Vercel | Env vars not added in Vercel, or `NODE_ENV` missing | Re‑check Vercel env vars, redeploy |
| 500 errors on every API call | `MONGO_URI` missing/invalid in production | Verify the connection string and DB user password |

---

## 11. Handy reference

| Item | Value in code |
| --- | --- |
| Frontend entry | `client/src/main.jsx` → `client/src/App.jsx` |
| Backend entry | `server/index.js` |
| API base (frontend) | `client/src/config.js` (reads `VITE_API_BASE_URL`) |
| Auth provider | Clerk (`@clerk/clerk-react`, `@clerk/express`) |
| Role guard (frontend) | `client/src/hooks/useIsAdmin.js` |
| Role guard (backend) | `server/middleware/roleMiddleware.js` |
| Admin dashboard route | `/admin` → `client/src/pages/Dashboard.jsx` |
| SPA routing config | `client/vercel.json` |
| Serverless config | `server/vercel.json` |

---

*Give this document to the church together with `PROJECT-ANALYSIS-AND-ROADMAP.md`, which explains the current state of every file and what to build next.*

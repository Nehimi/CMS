# Project Analysis & Next‑Steps Roadmap

**Document type:** Technical handover / audit + roadmap
**Scope:** Every significant file in the repository, its purpose, its current status, and a prioritised plan for what to do next.
**Companion document:** `WHITE-LABEL-LAUNCH-GUIDE.md` (how to deploy as a new church app).

---

## 1. Executive summary

**What is built:** A full‑stack church CMS (React + Express + MongoDB + Clerk) with authentication, roles, an admin dashboard, and modules for testimonials, contacts, members and giving. The public site is a polished bilingual (Amharic/English) marketing + content website.

**What works today:** Authentication, role‑based access, admin dashboard (overview, **posts publishing**, testimonies moderation, contact handling, member management), the full dynamic news pipeline (admin publishes → members read), contact submission, giving record storage, Clerk→MongoDB user sync.

**What is not finished:** Several routes are still open "for testing" and the hardcoded owner email remains (both intentionally left for now).

**Overall readiness:** *Demo/pre‑production ready.* With the items in Section 4 (Must) done, it becomes production‑ready for a real church.

Ratings (subjective, 1–10):

| Dimension | Score | Note |
| --- | --- | --- |
| UI / design quality | 9 | Modern, dark mode, animated, responsive |
| Feature completeness | 6 | Core modules present, news pipeline not wired |
| Security | 4 | Multiple test‑open routes + hardcoded admin email |
| Code organisation | 7 | Clear client/server split, some duplication |
| Deployability | 8 | Vercel config present, env‑driven API base |
| Documentation | 8 | Good existing docs; this adds handover + roadmap |

---

## 2. Architecture

```
┌─────────────────────────┐        HTTPS + JWT (Clerk)        ┌──────────────────────────┐
│  client/  (Vercel)      │  ───────────────────────────────► │  server/  (Vercel)       │
│  React + Vite + Tailwind│  ◄─────────────────────────────── │  Express + Mongoose      │
│  ClerkProvider (auth UI)│            JSON REST API           │  Clerk middleware        │
└─────────────────────────┘                                    └──────────────┬───────────┘
                                                                              │
                                                                   ┌──────────▼───────────┐
                                                                   │ MongoDB Atlas        │
                                                                   │ users, posts,        │
                                                                   │ testimonies,         │
                                                                   │ contacts, txns       │
                                                                   └──────────────────────┘
                     Clerk ──(webhook user.created/updated/deleted)──► server/index.js
```

- **Frontend** talks to the backend through a single configurable base URL (`client/src/config.js`).
- **Authentication** is entirely delegated to Clerk. The backend independently looks up the user's role in MongoDB to authorise admin actions.
- **Data** lives in MongoDB via Mongoose models.

---

## 3. File‑by‑file inventory

### 3.1 Client (`client/`)

**Configuration & entry**
| File | Purpose | Status |
| --- | --- | --- |
| `client/src/main.jsx` | App bootstrap, wraps app in `BrowserRouter` + `ClerkProvider` | OK |
| `client/src/App.jsx` | All routes; `/` redirects to `/news`; `/admin` guarded | OK |
| `client/src/config.js` | Single source of truth for `API_BASE_URL` | OK |
| `client/src/index.css` | Tailwind + theme CSS variables | OK |
| `client/vite.config.js` | Vite build config | OK |
| `client/vercel.json` | SPA rewrite → `index.html` | OK |

**Core components**
| File | Purpose | Status |
| --- | --- | --- |
| `components/Navbar.jsx` | Top navigation; shows dashboard link for admins | OK |
| `components/Footer.jsx` | Footer with links + church contact info | Review content |
| `components/Hero.jsx`, `Mission.jsx`, `NewsFeed.jsx`, `FeatureCard.jsx`, `Offerings.jsx` | Marketing sections | Mostly static copy |
| `components/CrossLogo.jsx` | Brand mark | Replace for new church |
| `components/AdminRoute.jsx` | Route guard for `/admin` | OK |
| `components/ScrollToTop.jsx`, `SectionDots.jsx` | UX helpers | OK |

**Hooks & context**
| File | Purpose | Status |
| --- | --- | --- |
| `hooks/useIsAdmin.js` | Shared admin/editor check with hardcoded owner fallback | **Contains hardcoded email — must change** |
| `context/ThemeContext.jsx` | Dark/light mode | OK |
| `services/api.js` | Axios helper — **not used by pages** | **Dead code (uses axios, not a dependency)** — delete |

**Pages (public)**
| File | Purpose | Status |
| --- | --- | --- |
| `pages/NewsPage.jsx` | News listing | Loads published posts from the API |
| `pages/NewsDetailPage.jsx` | Single article view | Loads the article from `GET /api/posts/:slug` |
| `pages/TestimoniesPage.jsx`, `TestimonyDetailPage.jsx` | Testimonies browse/detail | Needs verification against API |
| `pages/EventsPage.jsx` | Events listing | Verify if static or API |
| `pages/SermonsPage.jsx`, `SermonPlayPage.jsx` | Sermons listing/player | Verify media source |
| `pages/OfferingsPage.jsx` | Giving page | Wired to transaction API? verify |
| `pages/ContactPage.jsx` | Contact form | Wired (`POST /api/contacts`) |
| `pages/CharityPage.jsx`, `CharityRegistrationPage.jsx` | Charity projects + registration | Static data |
| `pages/AboutPage.jsx`, `VisionPage.jsx`, `ChoirPage.jsx`, `YouthPage.jsx`, `ChildrenPage.jsx`, `PrayerPage.jsx` | Ministry / info pages | Mostly static copy |
| `pages/PrivacyPolicyPage.jsx`, `TermsOfServicePage.jsx`, `CookiesPolicyPage.jsx` | Legal | Review for new church |
| `pages/AuthPage.jsx`, `LoginPage.jsx`, `SignupPage.jsx`, `RegistrationPage.jsx`, `VerifyEmailPage.jsx` | Auth / onboarding screens | Verify which are routed (only `/auth/*` and `/register` are) |

**Admin**
| File | Purpose | Status |
| --- | --- | --- |
| `pages/Dashboard.jsx` | Admin dashboard (Overview / Posts / Testimonies / Interactions / Members) | Posts publishing included |
| `pages/Dashboard_backup.jsx` | Old copy | **Dead code** — delete |

### 3.2 Server (`server/`)

**Entry & config**
| File | Purpose | Status |
| --- | --- | --- |
| `server/index.js` | Express app, CORS, Clerk middleware, webhook, route mounting, Mongo connect | OK, but CORS list + fallbacks need edits |
| `server/vercel.json` | Serverless build config | OK |
| `server/middleware/roleMiddleware.js` | `hasAdminAccess`, `isStrictlyAdmin` | **Contains hardcoded email fallback** |

**Models**
| File | Purpose | Status |
| --- | --- | --- |
| `models/User.js` | Users + roles (`member`/`editor`/`admin`) | OK |
| `models/Post.js` | Posts (news/event/announcement/editorial), auto‑slug | OK — **unused by UI** |
| `models/Testimony.js` | Testimonies with moderation status | OK |
| `models/Contact.js` | Contact messages + responses/notes | OK |
| `models/Transaction.js` | Giving records | OK |

**Controllers**
| File | Purpose | Status |
| --- | --- | --- |
| `controllers/postController.js` | List/read/create posts | OK; createPost role check is **commented out** (defence handled by middleware) |
| `controllers/testimonyController.js` | Testimony CRUD + moderation | OK |
| `controllers/contactController.js` | Contact CRUD + reply | OK |
| `controllers/userController.js` | `getMe`, list/update/delete users | OK; `getMe` promotes hardcoded email |
| `controllers/adminController.js` | Dashboard stats | OK |
| `controllers/transactionController.js` | Record/list giving | OK |

**Routes**
| File | Purpose | Status |
| --- | --- | --- |
| `routes/postRoutes.js` | `/api/posts` — public GET list/read, protected `POST` create, protected `GET /admin/all` for drafts | Correct |
| `routes/testimonyRoutes.js` | Public list/detail; **status + delete currently OPEN** | **Lock down** |
| `routes/contactRoutes.js` | Public create; **list/update/delete currently OPEN** | **Lock down** |
| `routes/userRoutes.js` | `/me` protected; **GET / currently OPEN** | **Lock down** |
| `routes/adminRoutes.js` | Stats; duplicated open + protected route | Remove open duplicate |
| `routes/transactionRoutes.js` | Record/list giving | OK (`/all` admin‑only) |

### 3.3 Docs (`docs/`)
Existing: `README.md`, `API-REFERENCE.md`, `DEPLOYMENT-GUIDE.md`, `TROUBLESHOOTING.md`, `FEATURES-REQUIREMENTS.md`, `docs-index.md`, `planning_phase_documentation.md`.
Added by this handover: `WHITE-LABEL-LAUNCH-GUIDE.md`, `PROJECT-ANALYSIS-AND-ROADMAP.md`.

---

## 4. Roadmap — what to do next

### PRIORITY 1 — Must do before going live (correctness + security)

1. **Finish the dynamic news pipeline** — ✅ **DONE.**
   - The admin Dashboard now has a **Posts** tab (create + publish + draft toggle) calling `POST /api/posts` and listing all posts via `GET /api/posts/admin/all`.
   - `client/src/pages/NewsPage.jsx` now loads published posts from `GET /api/posts`.
   - `client/src/pages/NewsDetailPage.jsx` now loads an article from `GET /api/posts/:slug`.
   - Result: admin publishes → members see it. (See launch guide Section 8.5.)

2. **Remove the hardcoded owner email** and rely on real roles:
   - `client/src/hooks/useIsAdmin.js`
   - `server/middleware/roleMiddleware.js`
   - `server/controllers/userController.js`
   - Seed the first admin directly in MongoDB instead.

3. **Lock down the test‑open routes:**
   - `routes/testimonyRoutes.js`: make `PATCH /:id/status` and `DELETE /:id` require `requireAuth()` + `hasAdminAccess`.
   - `routes/contactRoutes.js`: protect `GET /`, `PATCH /mark-seen`, `DELETE /:id`.
   - `routes/userRoutes.js`: protect `GET /` with `requireAuth()` + `hasAdminAccess`.
   - `routes/adminRoutes.js`: delete the duplicated open `/stats` route.

4. **Enforce the role check in code, not only middleware:** uncomment/implement the role assertion in `controllers/postController.js#createPost` as defence‑in‑depth.

5. **Verify CORS + env for the new church** (launch guide Steps 3.3 and 7.3).

### PRIORITY 2 — Should do soon (quality & reliability)

6. **Delete dead code:** `client/src/pages/Dashboard_backup.jsx` and `client/src/services/api.js`.
7. **Remove debug logging** in `roleMiddleware.js` and `contactController.js` (they log auth headers).
8. **Consistent API usage:** decide between `fetch` and the axios helper and use one pattern everywhere (currently `services/api.js` is orphaned and pages use `fetch`).
9. **Global error/empty states:** every data page should show a loading skeleton, an empty state, and an error state.
10. **Input validation** on the backend (e.g. `express-validator`) for posts, testimonies, contacts.
11. **Pagination/limits** on public `GET /api/posts` (currently returns all published posts).
12. **Verify the sermons and events pages** — confirm whether they're static or need their own models/APIs.

### PRIORITY 3 — Could do later (growth features)

13. **Image uploads**: currently `coverImage` is a URL string; add a real upload (e.g. Cloudinary/S3) so admins can upload photos.
14. **Rich text editor** for post content (Markdown or WYSIWYG) instead of a plain textarea.
15. **Real email sending**: `contactController` only `console.log`s email; wire up `nodemailer` (`EMAIL_USER`/`EMAIL_PASS`) to actually send replies, and a welcome email on signup.
16. **Real payments**: `transactionController` marks donations `completed` without a payment gateway. Integrate Stripe/Telebirr/Chapa before accepting money.
17. **Sermon/audio/video hosting + podcast feed.**
18. **Draft scheduling** (publish a post at a future `publishedAt`).
19. **Search across posts/testimonies** (text indexes already exist).
20. **Comments / prayer requests** with moderation.
21. **Analytics dashboard** (views per post, giving trends) — `views` counter already exists on posts and testimonies.
22. **Automated tests** (unit + API) and CI on GitHub.
23. **SEO**: meta tags / Open Graph per post, sitemap, and language alternates.
24. **Accessibility audit** (contrast, focus states, alt text).

---

## 5. Security hardening checklist

- [ ] All admin/editor endpoints behind `requireAuth()` + `hasAdminAccess`.
- [ ] No hardcoded admin email anywhere in the codebase.
- [ ] `CLERK_SECRET_KEY`, `MONGO_URI`, `CLERK_WEBHOOK_SECRET` only in `.env` (never committed) and Vercel env vars.
- [ ] `.gitignore` excludes `.env` (verify).
- [ ] CORS restricted to the church's own frontend origin.
- [ ] Rate limiting on public write endpoints (`POST /api/contacts`, `POST /api/testimonies`, `POST /api/transactions`).
- [ ] Sanitise/validate all user input server‑side.
- [ ] MongoDB Network Access reviewed (least privilege where possible).
- [ ] Remove verbose `console.log` of headers/auth objects from production code.
- [ ] Clerk production keys (`pk_live`/`sk_live`) used for the real church domain (not test keys).

---

## 6. Suggested "definition of done" for launch

A build is launch‑ready when:

1. An admin can sign in, create a post, and see it appear on the public news page within one refresh.
2. All Priority‑1 security items are complete.
3. The Go‑live checklist in `WHITE-LABEL-LAUNCH-GUIDE.md` (Section 9) is fully ticked.
4. The church owner has been handed both documents and can perform: deploy, create a post, moderate a testimony, reply to a contact.

---

## 7. Quick "where do I edit…" map

| I want to… | Edit this |
| --- | --- |
| Change the site name / logo | `components/Navbar.jsx`, `components/Footer.jsx`, `components/CrossLogo.jsx` |
| Change the API URL | `client/.env` → `VITE_API_BASE_URL` (read in `client/src/config.js`) |
| Change who is admin | MongoDB `users.role`, and remove owner fallbacks (see Section 4.2) |
| Add a public page | `client/src/App.jsx` + a new file in `client/src/pages/` |
| Add an API endpoint | new controller in `server/controllers/` + route in `server/routes/` + mount in `server/index.js` |
| Change admin navigation | `client/src/pages/Dashboard.jsx` → `sidebarItems` array |
| Change post fields | `server/models/Post.js` and `server/controllers/postController.js` |

---

*This analysis reflects the code as it exists in the repository. Ratings and priorities are recommendations to help the church plan the next phase.*

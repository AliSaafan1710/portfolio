# Ali Saafan — Interactive Portfolio Backend

Standalone Node.js + Express + MongoDB backend powering Ali Saafan's portfolio with real-time visitor & company tracking, custom recruiter links, project engagement, CV download tracking, contact inbox, and a protected Admin Analytics API.

## Quick Start

```bash
cd backend
npm install
npm run seed   # Seeds all 8 projects into MongoDB
npm run dev    # Starts API on http://localhost:4000
```

## API Endpoints

### 1. Tracking & Company Attribution (Public)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/track/visit` | Logs a visitor session (IP geo/org, device/browser, referrer, `?ref=` company link). Returns `{ visitorId, sessionId, companyName }`. |
| `POST` | `/api/track/event` | Logs interactive events (`project_view`, `project_click`, `cv_download`, `social_click`, `contact_open`, `section_view`). |
| `POST` | `/api/track/heartbeat` | Updates active session time-on-site (`durationDelta`) and pages viewed. |
| `GET` | `/go/:slug` | Shareable short company link (e.g. `/go/paymob`) — logs click and redirects to `FRONTEND_URL/?ref=:slug`. |

### 2. Portfolio & Interactive Content (Public)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/portfolio/projects` | Lists seeded projects (supports `?category=` and `?featured=true`). |
| `GET` | `/api/portfolio/projects/:slug` | Gets project details and increments `viewsCount`. |
| `POST` | `/api/portfolio/projects/:slug/like` | Increments `likesCount` and logs a `project_like` event. |
| `GET` | `/api/portfolio/cv` | Downloads `Ali_Saafan_Full_Stack_CV.pdf` and logs a `cv_download` event. |
| `POST` | `/api/portfolio/contact` | Saves recruiter/visitor message to MongoDB (and optionally emails via SMTP). |
| `GET` | `/api/portfolio/stats/public` | Returns public interactive counters (`totalProjects`, `totalVisits`, `totalCvDownloads`). |

### 3. Admin Analytics & Company Monitor (Protected)
Authenticate via `POST /api/admin/login` (returns JWT `Bearer` token) or send header `x-admin-key`.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Login with `ADMIN_EMAIL` & `ADMIN_PASSWORD` to get JWT token. |
| `GET` | `/api/admin/overview` | Full KPIs, 30-day daily visit chart, top countries, referrers, devices, and top projects. |
| `GET` | `/api/admin/visits` | Paginated visitor log (`?onlyCompanies=true`, `?companySlug=`, `?country=`, `?search=`). |
| `GET` | `/api/admin/companies` | Aggregated company/recruiter report (visits, unique visitors, CV downloads, projects viewed, time spent). |
| `GET` | `/api/admin/events` | Recent activity stream (`?type=cv_download`, `?companySlug=`). |
| `GET/POST` | `/api/admin/links` | List or create custom company tracking links (e.g., `Paymob`, `Vodafone`, `Swvl`). |
| `PATCH/DELETE` | `/api/admin/links/:id` | Update or delete a tracking link. |
| `GET/PATCH/DELETE` | `/api/admin/messages` | View, update status (`new`/`read`/`replied`/`archived`), or delete contact messages. |

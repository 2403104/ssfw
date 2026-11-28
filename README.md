# S.S. Fabrication Works — Website

A MERN-stack company site with a live, crowd-submittable "site log" of
completed fabrication jobs (photos/video + location), a dark/light theme,
and always-visible call / WhatsApp / email contact. Built as a single
Vercel project: React (Vite) frontend + Express API as serverless functions.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, lucide-react icons
- **Backend:** Express, running as a Vercel serverless function (`/api`)
- **Database:** MongoDB (Atlas free tier works well) via Mongoose
- **Media storage:** Cloudinary. The browser uploads photos/videos **directly**
  to Cloudinary using a short-lived signature from `POST /api/uploads/sign`, then
  sends only the resulting IDs to `POST /api/projects`, which verifies
  Cloudinary's response signature before saving. Files never pass through the
  Vercel function (its request body limit is ~4.5 MB).

## 1. Customize your content

Everything text/contact-related lives in one file:

```
client/src/data/company.js
```

Edit the phone number, WhatsApp link, email, address, owner name/bio,
services list, and stats there — nothing else in the code needs to change.

**Images to add yourself** (drop these into `client/public/`):
- `logo.png` — your firm's icon/logo, shown top-left in the nav
- `owner.jpg` — the owner's photo, shown in the About section

If either file is missing, the site automatically falls back to a clean
monogram placeholder, so nothing breaks if you skip this step.

## 2. Local development

```bash
npm run install:all        # installs server + client dependencies

cp .env.example .env       # fill in MONGODB_URI + Cloudinary keys
cp client/.env.example client/.env

npm run dev:server         # terminal 1 — API on http://localhost:5001
npm run dev:client         # terminal 2 — site on http://localhost:5173
```

The Vite dev server proxies `/api/*` to `localhost:5001` (see
`client/vite.config.js`), so you don't need CORS configuration locally.

Until `MONGODB_URI` is set, the site still runs and shows three sample
entries so the layout is never empty — the "Add a job" form will simply
show a friendly error until the database/Cloudinary are configured.

Optional: `npm run seed` inserts a few sample rows into your real database.

## 3. Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `MONGODB_URI` | Vercel + `.env` | MongoDB Atlas connection string |
| `CLOUDINARY_CLOUD_NAME` | Vercel + `.env` | Cloudinary account |
| `CLOUDINARY_API_KEY` | Vercel + `.env` | Cloudinary account |
| `CLOUDINARY_API_SECRET` | Vercel + `.env` | Cloudinary account |
| `ADMIN_TOKEN` | Vercel + `.env` | Shared secret required to `DELETE` a job entry |
| `CLIENT_ORIGIN` | optional | Only needed if the API is deployed separately from the frontend |
| `VITE_API_URL` | `client/.env`, optional | Only needed for a split deployment; leave blank when frontend + API share one Vercel project |

Free accounts:
- MongoDB Atlas: https://www.mongodb.com/atlas
- Cloudinary: https://cloudinary.com

## 4. Deploy to Vercel

1. Push this folder to a GitHub repo (or upload it directly in the Vercel dashboard).
2. In Vercel: **New Project → Import** your repo.
3. Leave **Root Directory** as the repo root. Vercel reads `vercel.json`
   (build command, `client/dist` output, rewrites) — no dashboard build settings needed.
   Static files are served first; only unmatched paths hit the rewrites
   (`/api/*` → the Express function, everything else → `index.html`).
4. Add the environment variables from the table above under **Project → Settings → Environment Variables**.
5. Deploy. Your site and API both live under the same domain:
   - `https://your-project.vercel.app/` — the site
   - `https://your-project.vercel.app/api/projects` — the API

Because the frontend and API share one Vercel project, `VITE_API_URL` should
stay **empty** — requests to `/api/...` are same-origin automatically.

### Scaling notes
- MongoDB connections are cached across warm serverless invocations (see `server/db.js`) to avoid connection-pool exhaustion under load.
- Media is served directly from Cloudinary's CDN, not from your Vercel functions, so image/video traffic scales independently of your API.
- The `/api/projects` list endpoint is capped (`?limit=`, default 100, max 200) and indexed by `createdAt` for fast pagination as the log grows.
- Uploads go browser → Cloudinary directly, so file size isn't limited by Vercel (Cloudinary free plan: 10 MB per photo, 100 MB per video). Images are delivered with `f_auto,q_auto`.
- To scale further: move to MongoDB Atlas's dedicated tiers, and add Redis-based caching in front of `GET /api/projects` if traffic grows significantly.

## 5. Moderating submissions

Anyone can add a job to the log from the site. To remove an entry:

```bash
curl -X DELETE https://your-project.vercel.app/api/projects/<id> \
  -H "x-admin-token: <your ADMIN_TOKEN>"
```

(A simple admin UI can be added later — this keeps the initial build lean.)

## Project structure

```
ss-fabrication-works/
├── api/
│   └── index.js          # Vercel serverless entry (wraps the Express app)
├── server/
│   ├── app.js             # Express app + routes
│   ├── db.js               # cached Mongoose connection
│   ├── config/cloudinary.js
│   ├── models/Project.js
│   ├── routes/projects.js   # list / create (JSON) / delete jobs
│   ├── routes/uploads.js    # signs direct-to-Cloudinary uploads
│   ├── local.js            # `node server/local.js` for local dev
│   └── seed.js             # optional sample-data seeder
├── client/                 # React + Vite + Tailwind frontend
│   └── src/
│       ├── components/     # Navbar, Hero, ProjectCard, UploadModal, ContactDock, ...
│       ├── data/company.js # <- all your editable text & contact info
│       └── api/api.js
└── vercel.json
```

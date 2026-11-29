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

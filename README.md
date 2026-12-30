# BridgeBee — Training & Placement Services

Full-stack, SEO-first web platform for **BridgeBee** (Bengaluru).

- **Frontend (`apps/web`):** Next.js 15 (App Router, TypeScript), Tailwind CSS (dark-first + light toggle), self-hosted `@fontsource` fonts, lightweight Framer Motion (`reducedMotion="user"`).
- **Backend (`apps/api`):** Node.js + Express (TypeScript), MongoDB (Mongoose), Zod validation, Helmet, CORS, rate limiting, Nodemailer SMTP alerts, HttpOnly JWT admin auth, private PDF/DOCX resume uploads.
- **Shared (`packages/shared`):** Types, Zod schemas, constants, and canonical 13-course catalog (8 IT + 5 Finance) with zero invented reviews, zero fake stats, and zero job-guarantee claims.

## Quick Start

1. **Install dependencies** (from repo root):
   ```bash
   npm install
   ```

2. **Configure environment files**:
   - Copy `apps/api/.env.example` → `apps/api/.env`
   - Copy `apps/web/.env.example` → `apps/web/.env.local`
   - Set a real `MONGODB_URI` (local MongoDB or Atlas) and a strong 32+ character `JWT_SECRET`.

3. **Build shared package & seed MongoDB**:
   ```bash
   npm run build:shared
   npm run seed
   ```
   This upserts the 13 courses, sample projects, open roles, blog posts, campaign landing pages, and creates the initial admin user from `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

4. **Run API and Web in separate terminals**:
   ```bash
   npm run dev:api   # http://localhost:4000
   npm run dev:web   # http://localhost:3000
   ```

## Production Build
```bash
npm run build
```

## Key Features & Security Notes
- **Private Resume Uploads:** PDF/DOCX only, MIME + extension + magic-byte validation, 5 MB limit, stored under `UPLOAD_DIR` (outside public webroot, gitignored), streamed exclusively to authenticated admins at `GET /api/admin/leads/:id/resume` with `X-Content-Type-Options: nosniff`.
- **Spam Protection:** Honeypot field (`website`), minimum submit-time check, Express rate limiting, and optional Cloudflare Turnstile verification (`TURNSTILE_SECRET_KEY`).
- **Consent-Gated Analytics:** GA4 (`NEXT_PUBLIC_GA4_ID`) and Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`) load strictly after a visitor clicks *Accept All* in the cookie banner.
- **UTM Attribution:** Captured on first landing (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) and attached to enquiry, hiring, and application submissions.
- **Email Alerts:** Configure `SMTP_*` variables in `apps/api/.env` to email alerts on every new lead. When blank, alerts log safely to the API console.
- **Razorpay-Ready Fees:** Course records include `feeInr`, `feeNote`, and `razorpayEnabled: false`. Online checkout is intentionally disabled until you enable payment credentials and add the server-side order verification routes.
- **SEO:** Server-rendered HTML, unique metadata/canonicals, single `<h1>` per page, dynamic `/sitemap.xml`, `/robots.txt`, and JSON-LD schemas (`LocalBusiness`, `Course`, `JobPosting`, `Article`, `BreadcrumbList`).

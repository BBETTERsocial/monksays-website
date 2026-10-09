# Monksays Superfoods Manufacturing Unit — Website

Premium B2B marketing site for contract & private-label nutraceutical manufacturing (softgel, Hard Capsule, powder, oil) in India.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Static generation for marketing pages
- Enquiry API at `/api/enquiry` (zod validation + honeypot; Resend or SMTP)

## Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local and src/lib/site-config.ts with real business details
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.example`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO/sitemap |
| `RESEND_API_KEY` | Send enquiries via [Resend](https://resend.com) |
| `ENQUIRY_TO_EMAIL` | Inbox for manufacturing enquiries |
| `ENQUIRY_FROM_EMAIL` | From address (must be verified with provider) |
| `SMTP_*` | Alternative to Resend |

In local development without email credentials, successful form posts are logged to the server console.

## Editing content

| What | Where |
|---|---|
| Phone, email, address, certifications | `src/lib/site-config.ts` |
| Landing FAQs, process, industries | `src/content/shared.ts` |
| Service page copy | `src/content/softgel.ts`, `hard-gel.ts`, `powder.ts`, `oil.ts` |
| Images | `public/images/` (replace SVG placeholders with WebP/AVIF photos) |

Certifications and stats only render when you fill real values in `site-config.ts` — empty values stay hidden.

## Deploy (Vercel)

1. Push to GitHub/GitLab.
2. Import the repo in Vercel.
3. Set env vars from `.env.example`.
4. Deploy. Production URL should match `NEXT_PUBLIC_SITE_URL`.

```bash
npm run build
npm run start
```

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run start` — serve production build

## Compliance notes

- Do not invent certifications, MOQs, timelines, client names or medical claims.
- Footer disclaimer is required for brand-owner product claims.
- Privacy/Terms pages are editable templates — have counsel review before go-live.

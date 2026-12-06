# WebSetu — websetu.live

Production website for **WebSetu Digital Solutions**, a web development and
digital growth agency serving businesses across India.

Canonical origin: **https://websetu.live** (non-www).

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4
- Nodemailer for enquiry emails
- Data-driven pages from `data/*.json`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run seo:audit` | Crawl every sitemap URL and check titles, descriptions, canonicals, H1s, OG/Twitter tags, JSON-LD and image alt text |

Run the SEO audit against a deployed site:

```bash
SEO_BASE_URL=https://websetu.live npm run seo:audit
```

## Enquiry email setup

The contact form posts to `app/api/inquiry/route.ts`, which sends the enquiry
by email through Nodemailer. Configure SMTP locally and on the host:

1. Copy `.env.example` to `.env.local`.
2. Fill in the SMTP values.
3. Restart the server.

Gmail requires 2-Step Verification and an
[App Password](https://myaccount.google.com/apppasswords) — a normal Gmail
password will not work.

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=sagarbishtz589@gmail.com
SMTP_PASS=your-16-character-app-password
MAIL_TO=sagarbishtz589@gmail.com
# MAIL_FROM="WebSetu Website <sagarbishtz589@gmail.com>"
```

`SMTP_HOST` is inferred as `smtp.gmail.com` when `SMTP_USER` is a Gmail
address. `MAIL_TO` defaults to the email in `data/site.json`; `MAIL_FROM`
defaults to `SMTP_USER`. The form collects only name, email, phone number,
state and service. Validation runs on both the client and the server, and a
missing mail configuration returns a clear error instead of silently dropping
the enquiry.

## SEO and crawl files

All canonical URLs, schemas, `robots.txt`, `sitemap.xml`, `feed.xml` and the
web app manifest derive from `siteUrl` in `data/site.json`.

| URL | Purpose |
| --- | --- |
| `/sitemap.xml` | 32 indexable URLs with service/blog image entries |
| `/robots.txt` | Crawl rules, host and sitemap declaration |
| `/feed.xml` | RSS feed for blog posts |
| `/manifest.webmanifest` | Web app manifest and icons |
| `/pricing` | Plan-level pricing with `OfferCatalog` schema |

Structured data includes `ProfessionalService`, `WebSite`, `Service`,
`OfferCatalog`, `BlogPosting`, `FAQPage`, `BreadcrumbList`, `ItemList`,
`CollectionPage`, `AboutPage` and `ContactPage`.

`proxy.ts` permanently redirects:

- `https://www.websetu.live/*` → `https://websetu.live/*`
- `https://websetu.in/*` and `https://www.websetu.in/*` → `https://websetu.live/*`
- Legacy `/services/crm` and `/services/gst-number-registration` → `/services`

## Deployment checklist

1. Point the apex domain `websetu.live` and `www` to the host. Add both in the
   host dashboard so `www` can reach the app and be redirected.
2. Point the legacy `websetu.in` domain (if retained) to the same deployment.
3. Add production environment variables:
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
   - `MAIL_TO` (business inbox) and optional `MAIL_FROM`
   - `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` when available
4. Deploy and verify HTTPS, then confirm the `www` and legacy redirects.
5. Submit `https://websetu.live/sitemap.xml` in Google Search Console and Bing
   Webmaster Tools.
6. Run `SEO_BASE_URL=https://websetu.live npm run seo:audit`.
7. Send one real enquiry and confirm delivery, subject line and `Reply-To`.

## Content data

- `data/site.json` — identity, contact details, navigation, page copy
- `data/services.json` — 12 services, plans, FAQs and metadata
- `data/blogs.json` — 6 articles, metadata and local images
- `data/legal.json` — legal page copy
- `data/home.json` — home page sections
- `data/testimonials.json` — testimonials

Changing `identity.siteUrl` in `data/site.json` updates canonicals, Open Graph
URLs, schemas, `robots.txt`, `sitemap.xml` and the RSS feed.
# websetu

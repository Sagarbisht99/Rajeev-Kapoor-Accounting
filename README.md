# Rajeev Kapoor & Associates (RKA)

Website for **Rajeev Kapoor & Associates**, a Partnership Firm of Chartered
Accountants with offices in Noida and Delhi.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4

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

## Enquiry email setup

The contact form posts to `app/api/inquiry/route.ts` and sends enquiries via
Nodemailer.

1. Copy `.env.example` to `.env.local`.
2. Fill in the SMTP values.
3. Restart the server.

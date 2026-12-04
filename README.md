# Veera Neerukonda, portfolio (veera_pf)

Next.js portfolio draft, one page per section, with Tailwind CSS, self hosted IBM Plex fonts and a small keyword based question widget (no AI service, no keys).

## Structure
- `data/content.ts`: all portfolio content
- `data/assistant.ts`: question widget answers
- `app/`, `components/`: pages and sections

## Run
```bash
npm ci
npm run dev       # http://localhost:3000
```

## Check
```bash
npm test && npm run build && npm run typecheck
```

## Deploy
Import the repository in Vercel; no build changes are needed. Optionally set `NEXT_PUBLIC_SITE_URL` to enable the sitemap and absolute social links.

## Configuration

No environment variables are required. Optionally copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`.

# The Compass Estates

Website starter for **The Compass Estates**, forked from the Gkioka Construction site template. Use this repo freely; it does not affect the Gkioka project.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Postgres via Cursor Apps Database (`pg` + local PGlite fallback)
- Resend for inquiry email notifications (optional)

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Dev server: http://localhost:4317

## Notes

- Brand copy starts as English placeholders; replace logos in `public/images/` and content in `src/data/`.
- Routes still use the original Greek path names (`/ypiresies`, `/erga`, …); rename them when you reshape the IA.

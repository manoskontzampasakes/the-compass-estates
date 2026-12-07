# Deploy στο Vercel: THE COMPASS ESTATES

## 1. Τοπικά αρχεία

```bash
cp .env.example .env.local
```

Άνοιξε το `.env.local` και βάλε:

```env
VERCEL_TOKEN=το_token_σου
VERCEL_PROJECT_NAME=the-compass-estates
```

Το token το φτιάχνεις εδώ: https://vercel.com/account/tokens

## 2. Deploy

```bash
npm install
npm run deploy:vercel
```

Το script διαβάζει το `VERCEL_TOKEN` από `.env.local` και κάνει production deploy στο project `the-compass-estates`.

## 3. Domain

Μετά το πρώτο επιτυχημένο deploy:

1. Vercel Dashboard → Project → **Domains**
2. Πρόσθεσε: `the-compass-estates.vercel.app`

## 4. Environment variables στο Vercel (production)

Στο project → Settings → Environment Variables πρόσθεσε (αν τα χρησιμοποιείς):

| Name | Σημείωση |
|---|---|
| `RESEND_API_KEY` | για emails προσφορών |
| `COMPASS_EMAIL` | παραλήπτης ειδοποιήσεων |
| `EMAIL_FROM` | verified sender στο Resend |
| `DATABASE_URL` | Postgres (προαιρετικά) |
| `NEXT_PUBLIC_SITE_URL` | `https://the-compass-estates.vercel.app` |
| `NEXT_PUBLIC_COMPANY_PHONE` | τηλέφωνο |
| `NEXT_PUBLIC_COMPANY_EMAIL` | email |
| `NEXT_PUBLIC_COMPANY_ADDRESS` | διεύθυνση |

## Σημαντικό

- Το `.env.local` **δεν** μπαίνει στο git.
- Μην στέλνεις το token σε chat.
- Αν έχεις Vercel team, βάλε και `VERCEL_SCOPE=το-team-slug`.

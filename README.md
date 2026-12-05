# Construction and Heating Company Ltd

Production Next.js 15 (App Router, TypeScript, Tailwind CSS, Framer Motion) website for **Construction and Heating Company Ltd** (`https://constructionandheatingcompanyltd.co.uk`).

- **Company No.:** 17610957 (Incorporated in England & Wales)
- **Registered Office:** 1, Apartment 6 Kings Avenue, London, United Kingdom, SW4 8DT
- **Contact Email:** `info@constructionandheatingcompanyltd.co.uk`

---

## Local Development

```bash
npm install
cp .env.example .env.local   # Add your SMTP_PASS for local email testing
npm run dev
```

Open `http://localhost:3000`.

---

## Deploying to GitHub & Netlify

### 1. Push to GitHub

```bash
git add .
git commit -m "Ready for Netlify deployment"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Import into Netlify

1. Log in to **Netlify** and choose **Add new site → Import an existing project → GitHub**.
2. Select your repository. Netlify automatically reads `netlify.toml` (`npm run build`, `.next`, Node 22) and enables the Next.js OpenNext runtime for App Router & `/api/contact`.
3. Under **Site configuration → Environment variables**, add:

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | `mail.constructionandheatingcompanyltd.co.uk` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `info@constructionandheatingcompanyltd.co.uk` |
| `SMTP_PASS` | *(Your Namecheap cPanel email password)* |
| `CONTACT_TO_EMAIL` | `info@constructionandheatingcompanyltd.co.uk` |

4. Trigger a deploy and connect your custom domain `constructionandheatingcompanyltd.co.uk`.

---

## Pre-Launch Checklist (`src/config/site.ts`)

Before switching DNS live, update the remaining fields in `src/config/site.ts` (and `public/llms.txt`):
- `phoneDisplay` & `phoneHref` (replace temporary `020 7946 0192` / `tel:+442079460192`)
- `accreditations.gasSafe.registrationNumber`
- `accreditations.niceic.registrationNumber`
- `accreditations.insured.registrationNumber`

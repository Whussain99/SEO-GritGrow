# GritGrow website

Marketing site for GritGrow, a marketing agency for tradespeople. Built with Next.js App Router, React and TypeScript.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- GSAP for scroll motion
- Resend for quote-form email delivery

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` for local work, and set the same names on the Netlify site.

Required for the quote form to send mail:

- `RESEND_API_KEY`: Resend API key. Keep this secret.
- `ENQUIRY_FROM`: sender address on a domain verified in Resend, for example `GritGrow <enquiries@your-domain>`.
- `ENQUIRY_TO`: inbox that should receive enquiries.

Recommended:

- `NEXT_PUBLIC_SITE_URL`: public site URL used for canonical links, Open Graph tags, `robots.txt` and the sitemap. Defaults to `https://gritgrow.co.uk`.
- `ENQUIRY_FORM_SECRET`: secret used to sign the form timing token.

Optional:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`: enable Cloudflare Turnstile. If either is unset, the form still works with the other checks.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: shared rate limiting. If unset, the form uses an in-memory sliding window.

## Quote form protection

The enquiry form keeps a honeypot field and adds:

- Per-IP rate limiting, using Netlify or forwarded IP headers
- A signed minimum fill-time check
- Optional Cloudflare Turnstile verification
- Length limits and validation on every field

If Resend or the enquiry inbox variables are missing, the form shows a generic error and does not expose an email address.

## Netlify deployment

This repository is set up to deploy to Netlify through Netlify's own GitHub integration. No GitHub Actions workflow or GitHub repository secrets are required.

1. In Netlify, create a site and connect it to this GitHub repository.
2. Leave the build command as `npm run build` and the publish directory as `.next`. `netlify.toml` already includes `@netlify/plugin-nextjs` and Node 22.
3. Add the environment variables above in Netlify under **Site configuration → Environment variables**.
4. Deploy. Netlify will build production from `main` and can create deploy previews for pull requests.

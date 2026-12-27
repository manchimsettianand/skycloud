# ORQEVIA corporate website

A Next.js App Router website for ORQEVIA, an aerospace technology initiative researching space-based data-centre infrastructure. The site presents the ODC-1 engineering concept, research roadmap, applications and founding team.

The visual language retains the existing black / deep-navy / silver / violet design system and cinematic ODC-1 concept imagery.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS 4 (global custom design system)
- Three.js / React Three Fiber for ODC model integration
- GSAP dependency included for future scroll choreography
- Zod server-side contact validation
- Resend HTTP API for contact email delivery

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure the contact form

1. Create a Resend account and API key at https://resend.com.
2. Verify a domain you control in Resend.
3. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local` and in your Vercel project environment variables.
4. `CONTACT_FROM_EMAIL` must use the verified domain. The destination is currently `manchimsettianand2004@gmail.com`.
5. Deploy and test with a real enquiry. Until these values are configured, the API intentionally returns HTTP 503 and the UI tells visitors to use the direct email address.

The API validates fields server-side and includes a honeypot field. For production traffic, add a persistent rate limiter (for example Upstash Redis) and a CAPTCHA/Turnstile check before launch.

## ODC-1 Blender model

The supplied source file is preserved at `source-model/SkyCloud_ODC1.blend` (legacy source filename). Browsers cannot render `.blend` files directly. The web-ready GLB is at `public/models/odc1.glb`.

## Content accuracy

Prototype figures shown on the site are explicitly marked as preliminary planning estimates from the ORQEVIA 1 kW Prototype Base Paper dated 21 October 2026. They are not verified flight specifications or proof of deployed capability. The website distinguishes current R&D from planned future stages.

## Deployment

1. Import this repository into Vercel.
2. Add the three Resend/contact environment variables.
3. Deploy, then test the contact form and navigation on desktop and mobile.

## Important pre-launch checks

- Replace the sender email with a verified ORQEVIA-owned domain.
- Add a privacy policy and applicable consent language before collecting visitor data.
- Add persistent rate limiting / CAPTCHA to the contact endpoint.
- Verify all technical, funding and partnership claims before publication.
- Update the Vercel project name and deployment domain after the brand transition.

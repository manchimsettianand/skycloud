# SkyCloud corporate website

A Next.js App Router website for SkyCloud, using the supplied brand logo, founder portraits, reference layout and ODC-1 concept visual. The visual language follows the requested black / deep-navy / silver / violet palette.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS 4 (global custom design system)
- Three.js / React Three Fiber dependencies included for the ODC model integration
- GSAP dependency included for future scroll choreography; the current build uses lightweight CSS motion and respects reduced-motion preferences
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

The API validates fields server-side and includes a honeypot field. For production traffic, add a persistent rate limiter (for example Upstash Redis) and a CAPTCHA/Turnstile check before launch. The in-memory process is not a reliable distributed rate limiter.

## ODC-1 Blender model

The supplied source file is preserved at `source-model/SkyCloud_ODC1.blend`. Browsers cannot render `.blend` files directly. Export a web-ready GLB from Blender and place it at `public/models/odc1.glb`.

Suggested export workflow:

1. Open `source-model/SkyCloud_ODC1.blend` in Blender.
2. Inspect the scene, camera, materials, and linked assets. If the original `.blend` references external textures or scripts, relink those assets first.
3. Select the ODC-1 model objects (exclude camera, world and any Earth/background environment if those should remain website layers).
4. Use **File → Export → glTF 2.0**.
5. Choose **glTF Binary (.glb)**, enable selected objects, materials and textures, and apply transforms.
6. Save as `public/models/odc1.glb`.
7. Optimize geometry and textures before deployment; keep the initial model payload small. A separate mobile-optimized GLB is recommended if the model is detailed.

The current website uses the generated cinematic ODC-1 concept image as a visual fallback and interactive subsystem selector. It does not claim that the Blender model is already wired into a live WebGL canvas. The GLB export is the remaining asset integration step.

## Content accuracy

The prototype figures shown on the site are explicitly marked as preliminary planning estimates from the SkyCloud 1 kW Prototype Base Paper dated 21 October 2026. They are not verified flight specifications or proof of deployed capability. The website distinguishes current R&D from planned future stages.

## Deployment

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Add the three Resend/contact environment variables.
4. Deploy, then test the contact form and all navigation links on desktop and mobile.

## Important pre-launch checks

- Replace the sender email with a verified SkyCloud-owned domain.
- Add a privacy policy and any applicable consent language before collecting visitor data.
- Add persistent rate limiting / CAPTCHA to the contact endpoint.
- Export and integrate the GLB model.
- Confirm the founders approve the supplied portraits and public profile text.
- Verify any technical or funding claims before publication.

# Baldwa Security Audit: Defensive Website Audit & Fix Prompt

**Target (preview):** https://baldwa-git-aqsaa-aqsaaworkk-1816.vercel.app/
This is a Vercel git-branch preview. The production domain is not yet confirmed.
**Business:** Baldwa & Associates, an architecture, interiors, BIM and PMC firm in Udaipur, Rajasthan, India.
**Stack (owner-stated, so verify it):** Next.js 16 App Router, React 19, TypeScript, plain CSS. GSAP (+ ScrollTrigger) and Lenis. three.js, React Three Fiber and drei. Josefin Sans and Archivo (logo only). Content in TypeScript data files. Asset scripts in Python/OpenCV, Node/sharp and ffmpeg. Hosted on Vercel. No backend is documented.
**Public surface (seen 7 Dec 2026):**
- Routes `/`, `/about`, `/projects`, `/services` (`#pmc`, `#design`, `#bim`) and `/contact`.
- Self-hosted MP4s in `/videos/` and images in `/images/`.
- An interactive 3D floor plan ("Sunfold Villa").
- **One enquiry form** with name, phone, project type (Residence / Villa / Interiors / Commercial / Other), plot location and description.
- No visible third-party embeds.

**Mission:** Audit the real repository and **implement and test defensive fixes**. Don't just give advice. Preserve the design, animations, 3D viewer, videos, SEO, mobile layout and legitimate enquiries.

## Verify these assumptions first
1. **"No backend" is a claim.** The form collects names and phone numbers, so find out exactly where submissions go (§2).
2. **Next.js on Vercel still runs server code** even when pages are static: RSC handling, `/_next/image`, and any middleware/proxy, route handler or server action. **Patch the framework regardless.**
3. **This is a preview.** Keep preview hygiene and production launch readiness as separate checklists.

## Rules
- Inspect the repo, lockfile, `next.config.*`, `vercel.json`, `.vercelignore`, `.gitignore`, CI and asset scripts, plus the deployed site's **public** behaviour (page source, DevTools, `curl -I`).
- **No exploits, brute force, load tests, port scans, directory busting or fuzzing against any deployed URL**, and no attacks on third parties. Test locally (`next build && next start`) or on an authorised preview, with providers mocked.
- No unnecessary packages, tracking or storage of visitor data. **Never log or commit secrets or real enquiry contents.**
- Label each item **Verified**, **Suspected**, **Platform-only** or **Legal (Indian counsel)**. Never claim the site is "100% secure" or legally compliant.

## Checklist (priority order)

### 0. Inventory
- Run `npm run build` and record the route table: Static (○) / SSG (●) / Dynamic (ƒ).
- Search the repo for: `route.ts`, `"use server"`, `middleware.ts` / `proxy.ts`, `fetch(`, `process.env`, `NEXT_PUBLIC_`, `dangerouslySetInnerHTML`, `eval`, `innerHTML`, redirects built from `searchParams`, `localStorage`, `document.cookie`.
- List every third-party origin in DevTools → Network across all pages. Expected: none.

### 1. Dependencies (highest priority)
- Record resolved versions of `next`, `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `lenis` and `sharp`.
- Check nextjs.org/blog, the GitHub advisories and `npm audit`. **As of 7 Dec 2026:** the November security release patched **16.4.5**, and a scheduled security release is due **15 Dec 2026 on 16.5.x**. Treat anything below 16.4.5 as vulnerable and plan for the 15 Dec patch. Re-check before acting. Updating React alone doesn't patch Next.js.
- Confirm `sharp` is patched (it's used by the image optimizer and the asset scripts).
- Upgrade to compatible patched versions. Keep a single lockfile.
- Review `postinstall` / `prepare` scripts and remove unused dependencies.
- Confirm the Python asset scripts are pinned, dev-only and never run in the Vercel build.
- Recommend Dependabot/Renovate and `npm audit signatures` in CI.

### 2. Enquiry form: where does the data go?
- **(A) `mailto:` / WhatsApp link:** build it with `encodeURIComponent` and cap field lengths.
- **(B) Third-party form service:** restrict its public key to allowed domains, enable spam protection, and check where and for how long submissions are stored.
- **(C) Server action or route handler** (so a backend does exist):
  - POST only, `Content-Type` check and a body size limit.
  - Strict schema (e.g. zod) that rejects extra fields.
  - Length caps: name 100, phone 20 (E.164, `+91` and international), location 200, description 3,000.
  - Project type limited to the five options.
  - Escape user text in email templates and strip CR/LF from anything that goes into headers.
  - Fixed server-side recipient and sender.
  - Generic errors, and no logging of enquiry contents.
  - Honeypot plus a minimum time-to-submit; Turnstile only if spam is real.
  - Rate limiting via Vercel Firewall or shared storage (not in-memory), keyed on Vercel's trusted client IP and kept loose enough for clients in India and abroad.
  - An Origin/CSRF check; never enable blanket CORS.
- **(D) The form does nothing but shows success:** report it as **High** (lost leads, misleading users). Propose (A) or (B) and implement it only with the owner's agreement.
- In all cases: don't store form data in `localStorage` or cookies, and show a short privacy notice at the form (§9).

### 3. Secrets and source exposure
- Visitors can always see client code, assets and network calls. **Don't obfuscate them; prevent real leaks.**
- Check DevTools (Elements/Sources/Network/Console/Application), `.next/static` and the RSC payloads for keys, tokens, private URLs, confidential comments, client names/fees and stack traces.
- Confirm `NEXT_PUBLIC_*` values are intentionally public. Use `server-only` for any secret.
- Confirm `productionBrowserSourceMaps` is off and no `.map` files are served. Set `poweredByHeader: false`.
- Confirm `public/` and the deployment contain no `.git`, `.env*`, backups, or raw sources (`.psd`, `.blend`, `.dwg`, `.rvt`, `.skp`, `.ifc`, client PDFs). Update `.vercelignore` / `.gitignore`.
- Run gitleaks or trufflehog over **full git history** and the build output. If a secret is found, it counts as exposed: ask the owner to rotate it.

### 4. 3D, media and asset pipeline
- **Metadata:** scan `public/` with `exiftool` for GPS, author names, camera serials and local paths. Fix the pipeline:
  - no `.withMetadata()` / `.keepMetadata()` in the sharp scripts
  - `-map_metadata -1` in ffmpeg
  - clean glTF/GLB `asset.extras`
  - add a CI check that fails on GPS or path metadata
- **Client privacy:** villa floor plans combined with a location can reveal a client's home layout. Confirm client permission and that no exact addresses or plot numbers are published. Fix the "[Location]" placeholder before launch.
- **External loaders:** drei can fetch from outside sites (the Draco decoder from gstatic, HDRIs for `<Environment preset>`, fonts for `<Text>`). Self-host whatever is needed.
- Don't load models or render HTML from URL parameters. Handle a missing WebGL or lost context gracefully.

### 5. Headers and transport
Set headers in `next.config.*` and test them with `curl -I` against local `next start`.
- **CSP:** start as Report-Only, then enforce. Starting point:
  - `default-src 'self'`; `style-src 'self' 'unsafe-inline'`
  - `img-src 'self' data: blob:`; `media-src 'self' blob:`; `font-src 'self'`
  - `connect-src 'self'` + the form endpoint; `worker-src 'self' blob:`
  - `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'self'`; `object-src 'none'`
  - no `'unsafe-eval'` unless something proven needs it
- **Inline scripts:** nonces force dynamic rendering. For this mostly static site, compare `'unsafe-inline'`, Next's experimental SRI and nonces, then recommend one with its trade-off. Don't silently make the site dynamic.
- Confirm the fonts come from `next/font` or local files, with no runtime request to Google Fonts.
- Add `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`. Add a `Permissions-Policy` that blocks camera, microphone, geolocation and payment but keeps fullscreen.
- **HSTS:** `.app` (and so `vercel.app`) is already HSTS-preloaded by browsers. For the custom domain, add HSTS only once HTTPS works everywhere, and `preload` only after checking every subdomain.
- Cache hashed static assets as immutable, and never cache form responses.
- Add `rel="noopener noreferrer"` to `_blank` links and check for open redirects.

### 6. Abuse and cost
- Limit `images.remotePatterns` to only what's needed, keep `dangerouslyAllowSVG: false`, and minimise image sizes/qualities.
- Compress the MP4s, use `preload="metadata"` or lazy loading, and set cache headers.
- Recommend Vercel Spend Management/usage alerts and Firewall rules, with Attack Challenge Mode for incidents.

### 7. Preview hygiene and launch readiness
- The preview is publicly reachable. Ask whether that's intended; if not, enable Vercel **Deployment Protection**.
- Verify `X-Robots-Tag: noindex` on the preview. Confirm `metadataBase`, canonical URLs, `sitemap.xml`, `robots.txt` and Open Graph URLs use the final domain.
- Scope Preview and Production env vars separately.
- Merge branch `aqsaa` into a protected `main` through a reviewed PR.

### 8. Manual owner settings (give steps, don't claim they're done)
- **Accounts:** MFA/passkeys on Vercel, GitHub and the registrar. Least-privilege roles. Remove old collaborators and audit tokens.
- **GitHub:** protected `main`, secret scanning with push protection, Dependabot, and least-privilege Actions permissions.
- **Vercel:** Deployment Protection, Firewall, log retention, usage alerts and a rehearsed Instant Rollback.
- **Domain at launch:** registrar lock and a CAA record. If the domain sends email, set SPF, DKIM, and DMARC starting at `p=none`.
- Rotate credentials only if they were exposed or the owner asks.

### 9. India privacy (flag for Indian legal review)
- The form collects personal data. Under the **DPDP Act 2023 + Rules 2025**, most obligations (notice, consent, safeguards, breach intimation, retention, grievance handling) apply from **13 May 2027**.
- Draft for review: a short form notice, a retention period, data minimisation (is plot location needed up front?) and who can access enquiries.
- Ask counsel:
  - which rules apply today (IT Act / SPDI Rules)
  - whether the CERT-In 2022 incident-reporting directions apply
  - about cross-border processing by Vercel and the form/mail providers
- No "DPDP compliant" or "certified secure" claims. No cookie banner unless non-essential cookies exist.

### 10. Incident readiness
Write a one-page `SECURITY-INCIDENT.md`:
- **Detect:** defacement, unknown deployments, new-device logins, a spam or bandwidth spike, leaked-token alerts.
- **Contain:** Instant Rollback, Firewall/Attack Challenge Mode, disable the form, revoke tokens and sessions.
- **Preserve:** export logs.
- **Recover:** rotate credentials, redeploy a reviewed commit, re-run the checks.
- **Notify:** ask counsel about CERT-In, the Data Protection Board and affected users.

## Tests to add
- **Build check:** fail on any unexpected dynamic route, route handler or server action.
- **Headers:** assert CSP, `nosniff`, Referrer-Policy, Permissions-Policy and `frame-ancestors`, and the absence of `X-Powered-By`.
- **Leaks:** no `.map` files or secret patterns in `.next/static`.
- **Metadata:** no GPS or local paths in `public/`.
- **Form:**
  - (A/B): validation, length caps, encoding, correct endpoint.
  - (C): valid enquiry, malformed JSON, oversized body, wrong content type, missing/extra fields, HTML escaping, invalid phone, honeypot, provider failure, rate limiting. Providers mocked.
- **Playwright (desktop + mobile)** on all five routes:
  - pages render with no CSP or console errors
  - GSAP/Lenis work
  - the 3D viewer controls respond
  - videos play, images load, and the form works

## Report
1. A findings table first: **issue | evidence | severity | impact | fix | Verified/Suspected/Platform/Legal**.
2. Safe code changes in small commits (deps, headers, form, leaks/metadata, tests), with diffs.
3. Results of lint, `tsc --noEmit`, tests, `npm audit`, the secret scan, the metadata scan and `npm run build`, plus a manual regression pass. **State which checks actually ran.**
4. Remaining risks and manual Vercel/GitHub/DNS steps.
5. A deployment and rollback checklist: preview → review → production, CSP Report-Only → enforce, rollback target noted before each deploy.
6. India privacy items for legal review.

Never claim security is guaranteed.

# TROTH Agency — Website

Marketing site for **TROTH Agency**, a TikTok growth partner built for smaller creators
(roughly 1K–50K followers). The site tells the story, shows the services and process,
presents sample creator results, lists plans, answers common questions, and takes
creator applications through a two-step form.

Built with **Vite + React + TypeScript + Tailwind CSS v4**, with self-hosted fonts
(no external font or CDN requests).

---

## Quick start

Requires Node.js 20+ (developed on Node 26).

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # type-check and build for production into dist/
npm run preview   # serve the production build locally
```

> On Windows PowerShell, if `npm` is blocked by your execution policy, run `npm.cmd` instead.

The production build in `dist/` is fully static and can be deployed to any static host
(Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, etc.). No server is required unless
you connect a form backend (see below).

### Deploying to GitHub Pages

This repo ships with `.github/workflows/static.yml`, which runs `npm ci` and
`npm run build` on every push to `main`, then publishes the compiled `dist/` folder to
GitHub Pages.

One-time setup on GitHub: open **Settings → Pages** and set **Source** to
**GitHub Actions**. (If the repo uses GitHub's default "Static HTML" workflow, it must be
replaced — that workflow uploads the raw repo, which shows a white screen because
browsers cannot run `src/main.tsx` directly.)

The site then goes live at `https://<your-username>.github.io/<repo-name>/`.
`vite.config.ts` sets `base: './'` and every image is resolved through the `asset()`
helper in `src/lib/utils.ts`, so the build works from the domain root or any subpath
with no extra configuration. If you ever rename the repo, nothing needs changing.

> Never commit `dist/` manually — the GitHub Actions workflow builds it for you.

---

## Project structure

```
src/
  main.tsx                 App entry + font imports
  App.tsx                  Page composition and shared state (plan prefill, legal modal)
  index.css                Design tokens (@theme), component classes, animations
  data/
    content.ts             ALL site copy and data — edit here first
  components/
    Header.tsx             Announcement ticker, sticky nav, scroll progress, mobile menu
    Hero.tsx               Headline, CTAs, phone mockups, stats bar
    MarqueeBand.tsx        Scrolling service band
    sections/Why.tsx       "Solo vs TROTH" comparison
    sections/Services.tsx  Five-service bento grid + niches
    sections/Process.tsx   4-step growth process
    sections/Results.tsx   Creator snapshots (featured case studies)
    sections/Testimonials.tsx  Testimonial carousel (autoplay + pause control)
    sections/Pricing.tsx   Kickstart / Momentum / Partner plans
    sections/FAQ.tsx       Accordion + email contact card
    Apply.tsx              Two-step creator application form
    Footer.tsx             Footer links, socials, legal triggers
    LegalModal.tsx         Privacy Policy / Terms of Service dialog
    ui.tsx                 Logo, SectionLabel, Reveal, Counter, Stars, Sparkle
    BrandIcons.tsx         TikTok / Instagram / YouTube SVG icons
  hooks/                   useInView, useActiveSection
  lib/utils.ts             cx, scrollToId, prefersReducedMotion
public/
  images/                  Optimized WebP creator photos
  favicon.svg
```

---

## Editing content

Almost every word on the site lives in [`src/data/content.ts`](src/data/content.ts):

- `heroStats`, `marqueeItems`, `soloProblems`, `trothWins`
- `services`, `niches`, `steps`, `caseStudies`, `testimonials`
- `plans`, `faqs`, `planOptions`, `followerOptions`, `nicheOptions`, `goalOptions`
- `contactEmail` — currently `hello@troth.agency`

Section headings and supporting copy live in the matching component under
`src/components/`.

### Brand styling

Colors, fonts, and shared styles are defined in [`src/index.css`](src/index.css):

- Palette tokens: `--color-paper`, `--color-cream`, `--color-ink`, `--color-lime`,
  `--color-coral`, `--color-ink-soft`, `--color-error`
- Fonts: Bricolage Grotesque Variable (display), Instrument Sans Variable (body),
  Instrument Serif (accent italics)
- Shared classes: `.btn`, `.btn-primary`, `.btn-lime`, `.btn-outline`, `.field`,
  `.shadow-hard*`, `.display`, `.serif-accent`, `.container-x`

### Images

Creator photos live in `public/images/` as WebP files (`maya`, `andre`, `zoe`, `jules`,
`nia`). To swap in real team or creator photos, replace the files and keep the same
names, or update the paths in `src/data/content.ts` and `src/components/Hero.tsx`.
The hero images are preloaded in `index.html` — update that too if you rename `maya.webp`.

---

## Application form

The form is in `src/components/Apply.tsx`.

**Default behavior (no backend configured):**
1. The visitor fills step 1 (name, email, TikTok handle) and step 2 (followers, niche,
   goal, plan, optional notes).
2. On submit, the application is saved to `localStorage` (key `troth_applications`) as a
   local backup, and the visitor sees an **"Application ready"** screen with:
   - **Open email draft** — opens a pre-filled `mailto:` to `hello@troth.agency`
   - **Copy application** — copies the formatted summary to the clipboard

> This means nothing is sent to a server unless the visitor hits send in their email app.
> For automated capture, connect a form endpoint.

**Connect a real endpoint:**

1. Copy `.env.example` to `.env`.
2. Set `VITE_FORM_ENDPOINT` to a URL that accepts a JSON `POST`, for example a
   [Formspree](https://formspree.io/), Basin, or Getform form URL, or your own API.
3. Rebuild/restart the dev server.

The POST body contains:

```json
{
  "name": "...",
  "email": "...",
  "handle": "...",
  "followers": "1K–5K",
  "niche": "Food & recipes",
  "goal": "Land brand deals",
  "plan": "Momentum",
  "notes": "...",
  "summary": "TROTH Agency — Creator application\n\n...",
  "source": "troth.agency",
  "submittedAt": "2026-01-01T00:00:00.000Z"
}
```

With an endpoint set, a successful submit shows **"Application received"** instead of
the email-draft screen. If the request fails, the visitor sees an inline error with the
contact email.

Choosing a plan in the Pricing section scrolls to the form and pre-selects that plan
(a small "Applying for: …" chip appears on step 1).

---

## Before you launch: replace placeholder content

The design and code are production-ready, but the **content is illustrative sample copy**
invented for this build. Replace all of the following with real, verifiable information:

| Item | Where | Note |
| --- | --- | --- |
| Stats (`120+ creators`, `48M+ views`, `92%`, `4.9/5`) | `heroStats` in `content.ts` | Use real numbers you can back up |
| Case studies (Zoe, Nia, Jules — follower counts, views, deals) | `caseStudies` in `content.ts` | Use real creators with permission |
| Testimonials (Maya, Zoe, Andre, Nia) and "80+ reviews" rating | `testimonials` in `content.ts`, `Testimonials.tsx` | Replace with real quotes/reviews |
| Pricing (`$249`, `$549`, Partner custom) and plan features | `plans` in `content.ts` | Confirm your actual offers |
| FAQ answers (timelines, cancellation terms, deal commissions) | `faqs` in `content.ts` | Make sure they match your real policies |
| Social links | `socials` in `Footer.tsx` | Currently point to platform home pages — link your real profiles |
| Contact email / domain | `contactEmail` in `content.ts`, `index.html`, `.env` | Currently `hello@troth.agency` |
| "Reviewing applications for the January cohort" badge | `Footer.tsx` | Update or remove |
| Privacy Policy & Terms of Service | `LegalModal.tsx` | Placeholder legal copy — have a professional review before launch |
| Photos | `public/images/*.webp` | AI-generated creator imagery — replace with real photos or licensed stock |
| Open Graph image & canonical URL | `index.html` | Add your real domain and a 1200×630 share image |

Also note the FAQ and pricing copy promise things like "no follower minimum",
"cancel anytime with 30 days' notice", and "you keep 100% of brand deal income" —
make sure those are true for your business before publishing.

---

## Accessibility & motion

- Skip-to-content link, semantic landmarks, and a logical heading order
- Keyboard-accessible mobile menu, FAQ accordion (with `inert` closed panels),
  testimonial carousel (arrows, dots, play/pause), and legal modal (focus trap,
  Escape, backdrop close, focus restore)
- Form errors use `role="alert"`, `aria-invalid`, and focus the first invalid field
- `prefers-reduced-motion` disables marquee, reveal, and count-up animations; the
  testimonial carousel starts paused and can be resumed manually
- Form inputs use 16px text to avoid iOS zoom-on-focus

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses CSS `inert`, `:has`
where applicable via Tailwind utilities, and `IntersectionObserver`.

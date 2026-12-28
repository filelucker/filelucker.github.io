# Chart

Stack: Astro 5.3.0 (SSG), Tailwind CSS 4.0.9 (`@tailwindcss/vite`), TypeScript, Vite 6
Platforms: web (responsive mobile to desktop, light and dark themes)
Visits: on

## Top tasks
1. Scan production experience, architecture, and flagship projects to evaluate fit (`/` -> `/flagship/`, `/playbook/`)
2. Download the resume PDF (Header / Hero CTA -> `/Md_Moniruzzaman_Senior_Mobile_Engineer_Resume.pdf`)
3. Submit a consultation inquiry or jump to direct contact channels (`/` -> `/skills/#contact-form-container`, email/LinkedIn/WhatsApp/GitHub)

## Users and context
Hiring managers, recruiters, and fintech/POS clients browsing on desktop or phone to evaluate senior mobile/systems architecture fit and initiate consulting or hiring conversations.

## Brand
- Color: Monochrome neutral ramp with **Deep Teal** accent — Light `#FAFAFA` page, `#FFFFFF` raised, `rgba(15,23,42,0.11)` hairline, `#111317` text, `#4A5260` secondary, `#525B68` muted, `#0F766E` accent; Dark `#111317` page, `#181B22` raised, `rgba(255,255,255,0.09)` hairline, `#F1F3F5` text, `#A6B0BF` secondary, `#8B95A5` muted, `#0F766E` button / `#67DFD2` text/link accent (from `src/styles/global.css`)
- Type: `Plus Jakarta Sans` (`--font-sans`) for body/headings, `JetBrains Mono` (`--font-mono`) for technical metadata, metrics (`tabular-nums`), and IDs
- Keep: Dual typeface pairing, tabular monospace metrics on hairline ledgers, optional GA4 (`PUBLIC_GA_MEASUREMENT_ID`, no ad SDKs)
- Style: monochrome (Deep Teal accent), 2026-12-28

## Accepted
- `monochrome` palette waiver (section 6 of `tells.md`): Single Deep Teal accent with neutral surfaces and semantic status colors only where status exists, 2026-12-28.
- `unverified-claim` / `invented-stat` (existing figures in `src/data/*` and matching `HeroOverview.astro` summary copy): Owner confirmed recommended default that existing portfolio metrics (`1M+`, `10K+`, `650,000+`, `99.98%`, `100,000+`, `2.5M+`, `-30%`, `-40%`, `95%`, `20%`, `40%`, `60%`, `5+`, etc.) are real and verified, 2026-12-28.
- `slop-gradient` (canvas art in `src/lib/game404/renderer/environmentRenderer.ts:120` and `runnerArt.ts:86`): 404 game twilight sky and character cheek blush, not UI chrome, 2026-12-28.
- `oops-error` (`GameStage.astro:96`, `gameHudController.ts:98`): Playful 404 game-over copy, not an error state, 2026-12-28.
- `focus-removed` (`PortfolioLayout.astro:54`, `404.astro:24`): Intentional `focus:outline-none` on `<main tabindex="-1">` skip-link target, 2026-12-28.

## Off limits
- Clean URL slugs and tab routing (`/`, `/overview/`, `/flagship/`, `/projects/`, `/skills/`, `/timeline/`, `/playbook/`, `/deep-dives/`, `/404/`): External/SEO links and sitemap depend on them.
- FormSubmit AJAX contact endpoint (`https://formsubmit.co/ajax/contact@moniruz.dev`): Backend integration owned by the site owner.
- GA4 integration (`GoogleAnalytics.astro`) and resume PDF path (`/Md_Moniruzzaman_Senior_Mobile_Engineer_Resume.pdf`): Existing analytics and direct download URL.
- 404 Dhaka runner game mechanics/art (`src/lib/game404/*`): Only accessibility/motion/copy tweaks unless explicitly requested.

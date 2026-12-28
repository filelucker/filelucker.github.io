Dr. Unslopovich's diagnosis
Verdict: The contact form can falsely claim a message was sent on a 200 error response, muted and accent tokens fail WCAG AA contrast in both themes, animations ignore reduced-motion preferences, and the chrome leans on the emerald-cyan-indigo glow template.
Stack: Astro 5.3 + Tailwind CSS v4 (site, static web)
Reviewed: `/` (Overview tab) and `/skills/` (Skills Matrix, Timeline, and Direct Consultation Inquiry form) — code only (Chrome DevTools remote debugging unavailable; `dist/` exists with a stale `contact/` folder, not reviewed); detector run on `src/` (52 files, 119 raw hits).
Top tasks: (1) Scan experience and flagship architecture to evaluate fit / download the resume PDF; (2) Submit a consultation inquiry or jump to direct contact channels.
Score: 14/24 Admitted  Task path 3 · Truth 2 · Native fit ~3 · States ~2 · Access ~2 · Specificity 2
Performance: Not profiled. Suspected leads: (a) `PortfolioLayout.astro:54-71` renders all 4 tab panels into the HTML of every route (`hidden` class on inactive tabs), inflating initial DOM size for single-tab visitors; (b) `SeoHead.astro:77` loads two Google Fonts families (`JetBrains Mono` 5 weights + `Plus Jakarta Sans` 5 weights) from a third-party origin; (c) `contactFormController.ts` runs and initializes on every route even when `/skills/` is hidden.

Critical
- `src/lib/contact/contactFormController.ts:125` `if (response.ok || result.success === 'true' || result.success === true)` treats any HTTP 200 response as success, so if FormSubmit returns HTTP 200 with `{ success: "false" }` (e.g., unactivated form or rejected payload), the UI falsely displays `"✓ Message sent!"` and clears the user's message -> check `response.ok && (result.success === 'true' || result.success === true)`, and keep form data intact on failure.
- `src/components/overview/FlagshipProjectsOverview.astro:83-121` Icon-only store/website/GitHub/APK/Drive `<a>` links carry only `title={app.label}` with no `aria-label` or `sr-only` text (and compact `p-1.5` + `w-3.5` sizing) -> add `aria-label={app.label}` (or `<span class="sr-only">{app.label}</span>`) and enlarge padding to at least `p-2` / 32px+ touch target.
- `src/styles/global.css:19,37` + `src/components/layout/Header.astro:92` + `src/components/overview/HeroOverview.astro:42` + `src/components/skills/CredentialsAndHonorsSection.astro:94-105` Computed WCAG contrast fails AA (4.5:1) for normal text across key surfaces:
  - White `#ffffff` on `bg-emerald-600` (`#059669`) primary CTA buttons & skip link = **3.77:1** -> darken button fill to `bg-emerald-700` (`#047857`, **5.48:1**).
  - Dark mode `--text-muted` (`#64748b`) on `--bg-card` (`#111726`) = **3.76:1** and on `--bg-main` (`#090d16`) = **4.08:1** -> lighten dark `--text-muted` to `#94a3b8` or `#8294ad` (check >= 4.5:1 on `#111726`).
  - Light mode accent text: `text-emerald-500` on white = **2.54:1** (`CleanArchitectureDiagram.astro:11,137`, `FlagshipDeepDives.astro:57`, `SkillsMatrixSection.astro:17`), `text-cyan-500` on white = **2.43:1** (`FlagshipProjectsOverview.astro:11`, `SkillsAndTimeline.astro:11`), `text-amber-500` on white = **2.15:1** (`CredentialsAndHonorsSection.astro:94-105`), `text-emerald-600` on white/slate-50 = **3.77:1 / 3.60:1** (`Header.astro:11`, `ContactSection.astro:25,122`), and `text-cyan-600` = **3.68:1 / 3.52:1** -> standardize on `-700` shades in light mode (e.g., `emerald-700` 5.48:1) and `-300`/`-400` in dark mode.

Noticeable
- `src/styles/global.css:101-118` (also `FlagshipDeepDives.astro:108`, `GameStage.astro:141`, `NotFoundGame.astro:7`, `headerController.ts:72`) Animations (`fadeIn`, `statusPulse`, `game404Bob`, `animate-pulse`) have no `@media (prefers-reduced-motion: reduce)` fallback -> add a global reduced-motion rule in `global.css` (and cover `game404Bob` in `GameStage.astro`).
- `src/lib/contact/contactFormController.ts:79` `JSON.parse(localStorage.getItem(STORAGE_KEY_COUNT) || ...)` has no `try/catch`; blocked or malformed storage throws inside the submit handler and silently prevents submission -> wrap storage reads/writes in `try/catch` (matching `headerController.ts:27-39`).
- `src/lib/overview/overviewController.ts:9` `navigator.clipboard.writeText(emailValue).then(...)` has no `.catch()` handler; permission denial or restricted browser context silently does nothing -> add a `.catch()` that displays the email or prompts manual copy.
- `src/components/skills/ContactSection.astro:82,87,93,106` Form `<input>`, `<select>`, and `<textarea>` use `text-xs` (12px), which triggers iOS Safari auto-zoom on focus -> use `text-base sm:text-xs` (16px on mobile) to prevent forced zoom.
- `src/components/overview/HeroOverview.astro:27` and `src/components/skills/ContactSection.astro:6` Emerald-cyan-indigo `bg-clip-text` gradient headline (`slop-gradient`, `gradient-text`) and blurred gradient halo behind the contact card -> switch to solid theme color emphasis and flat surface elevation unless part of a recorded brand decision.
- `src/components/overview/CleanArchitectureDiagram.astro:24,52,80,108` Thick `border-l-4` colored stripes on cards with 1px borders on the other sides (`edge-stripe`), nested sub-cards inside `.terminal-card`, and `"100% PRODUCTION VERIFIED"` badge at `:141` -> replace colored side stripes with subtle border/header tokens and clarify what `"verified"` refers to (or remove the percentage).
- `src/layouts/PortfolioLayout.astro:54-71` (performance lead, suspected) Every route ships all 4 tab panels in the DOM; `src/components/layout/SeoHead.astro:77` (performance lead, suspected) loads two Google Fonts families with 5 weights each -> consider trimming unused font weights and profiling LCP/bundle payload on a production build.

Minor (top 8 root causes; 3 single-hit rules summarized)
- `tracked-caps-label` (17 hits across 6 files, led by `ContactSection.astro` with 9) Small uppercase tracked labels on form labels, metadata, and badges -> use sentence case for form labels and captions.
- `status-dot` (16 hits across 11 files, e.g., `FlagshipDeepDives.astro:10`, `Footer.astro:13`, `SkillsAndTimeline.astro:12`) Decorative colored dots beside headings and labels carrying no live state -> keep only for real status indicators with text backup.
- `hover-scale` (11 hits across 3 files: `FlagshipDeepDives.astro:122-157`, `HeroOverview.astro:42-147`, `ContactSection.astro:116`) Scaling icons/buttons/portrait on hover -> prefer color or border shifts.
- `transition-all` (10 hits across 10 files) Transitions all CSS properties -> specify `transition-colors` or `transition-[transform,opacity]`.
- `glow-shadow` (9 hits across 6 files, including `global.css:83` dark `.terminal-card:hover` emerald glow) Colored glow shadows -> use neutral depth shadows or border highlights.
- `template-punctuation` (4 hits: `CleanArchitectureDiagram.astro:138`, `timeline.ts:42,56,69`) Metric strings joined with `•` -> split into separate lines/tags or concise phrases.
- `em-dash` (3 hits in 404 game copy: `NotFoundGame.astro:19`, `RunSummaryCard.astro:48`, `gameHudController.ts:130`) Em dashes in short UI strings -> replace with commas or periods.
- `buzzword-copy` (2 hits: `projects.ts:37` `"Next-gen... ultra-fast"`, `:231` `"seamless"`) Marketing filler -> state the concrete behavior/constraint instead.
- Plus 3 single-hit Minor rules: `decorative-pulse` (`FlagshipDeepDives.astro:108`), `sparkle-icon` (`GameStage.astro:42`), `glass-everywhere` (`GameStage.astro:18`).
- `src/components/layout/SeoHead.astro:83-90` Theme initializer always defaults to `'light'` instead of checking `prefers-color-scheme: dark` when no preference is stored.
- `src/components/layout/Header.astro:101-114` Below `xl` (1280px), nav drops into a horizontal scroll strip with `no-scrollbar` (scroll affordance may be hidden on 375px — unverified visually).

Ask first
- `unverified-claim` (12 hits) and `invented-stat` (12 hits) across `HeroOverview.astro:32`, `profile.ts:5-23`, `projects.ts:8-105`, `siteMeta.ts:60-65`, `timeline.ts:38-69`, `playbook.ts:30`, and `CleanArchitectureDiagram.astro:141` (`1M+`, `10K+`, `650,000+`, `99.98%`, `100,000+`, `2.5M+`, `-30%`, `-40%`, `95%`, `20%`, `40%`, `60%`, `5+`, `100%`) -> confirm which figures are verified/publicly defensible (with source/date/unit) and record accepted ones in `.unslop-anything/chart.md`.
- Brand palette & style: confirm whether the emerald-cyan-indigo terminal/cyber-grid theme is intentional brand identity before altering gradients, glow shadows, or mono typography.

Worth keeping
- Real semantic navigation: `<a href>` tabs with `aria-current="page"`, skip-to-content link, `history.pushState`/`popstate` URL sync, and modifier-key click pass-through (`headerController.ts:95-103`).
- Zoom stays enabled (no `maximum-scale=1` or `user-scalable=no`).
- Portrait uses `<picture>` WebP fallback with explicit `width="848" height="925"` and `fetchpriority="high"` (`HeroOverview.astro:139-148`).
- Contact form includes explicit `<label for>`, `aria-live="polite"` status region, character counter, rate-limit feedback, and a `mailto:` + WhatsApp recovery path on network error (`ContactSection.astro`, `contactFormController.ts`).
- Resume PDF exists in `public/Md_Moniruzzaman_Senior_Mobile_Engineer_Resume.pdf` (39.6 KB) and downloads directly.
- Deep, specific domain content (ISO 8583, SQLite WAL, Sunmi/Pax/Ingenico HAL, PCI-DSS v4.0.1, Dhaka twilight 404 runner game) sets the site apart from generic boilerplate once the visual tells are pared back.

Not checked
- Live rendered screenshots at 375, 768, 1280, and 1920 wide in light and dark modes (browser subagent could not attach: Chrome DevTools `DevToolsActivePort` missing).
- Horizontal overflow, above-the-fold framing at 1280×800, mobile horizontal nav clipping, and 200% zoom reflow.
- Interactive keyboard tab order, rendered `:focus-visible` ring visibility (especially `ContactSection` inputs using `focus:ring-emerald-500/20`), and screen-reader announcements.
- DOM probe metrics (`dom-probe.js`) on rendered pages.
- FormSubmit live endpoint behavior and actual console/network errors.
- Performance (not profiled).
- Visual review of `/flagship/`, `/playbook/`, and `/404/` tabs (only detector scan + spot reads).
- Stale `dist/contact/` directory vs `src/pages/[tab].astro` (no `contact` slug in `getStaticPaths()`).

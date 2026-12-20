# glid.cash

Marketing site for Glid, an open-code, self-custody Bitcoin wallet for iPhone (a real wallet in beta on TestFlight with real bitcoin, not yet on the App Store). A landing page (`/`), a screen gallery (`/screens`), Features (`/features`), Security (`/security`), Support (`/support`) and legal pages (`/privacy`, `/terms`), prerendered as a static site.

This repository is public and part of Glid's open-code project, so this file is written for anyone working on the site. Keep it current: when a convention changes, a new pattern is introduced, or something non-obvious is learned, update the relevant section here in the same change. Personal or machine-specific notes (local setup, individual workflow) go in `CLAUDE.local.md`, which is git-ignored.

## Product wording and licensing

- Lead general wallet positioning with **self-custody**, including the site title. Keep **open-code** when discussing code openness, when both qualities are named, or when nearby copy already leads with self-custody (as in HomeIntro). When describing code openness, use **open-code**. Standalone “open” and “Free and Open” are fine. The code is public so people can read and audit it; this does not grant unrestricted commercial reuse.
- The iPhone app uses **Creative Commons Attribution-NonCommercial 4.0 (CC BY-NC 4.0)**, as recorded in the app repository’s `LICENSE`. Reuse requires attribution and is limited to non-commercial purposes under that licence. Third-party parts retain their own licences.
- The app licence excludes the Glid name and logo; forks must use another name and logo. A trade mark application for the name has been submitted.
- This website’s code uses the **same licence as the app, CC BY-NC 4.0** (`LICENSE`). Original images, video, the site’s copy and branding remain reserved, and third-party assets keep their existing licences. Say "open-code" about both.

## Stack

- Nuxt 3 (Vue 3, `<script setup>`). Pages are prerendered; the only server code is the waitlist sign-up route.
- SCSS (sass), no CSS framework. Do not add Tailwind or a UI library.
- GSAP + ScrollTrigger for scroll effects, Lenis for smooth scrolling, Splitting for word splits.
- Three.js for the 3D phone in the banner, on all screen sizes (loaded client-side only).
- Hosted on Vercel, which must build with `npm run build` (not `generate`) so the sign-up route deploys as a function; the pages are still prerendered via `nitro.prerender.routes`.
- Node ≥ 20.12 (the Nuxt CLI fails on older versions). `npm run dev` for development (the sign-up route works there too), `npm run build` for the production build, `npm run generate` for a static-only build (no sign-up).
- Tests: `node --test tests/*.test.mjs` (currently just the text-scramble animator).

## Layout of the codebase

- `pages/index.vue`: the homepage: `HomeBanner3D`, `HomeIntro`, `Slideshow` (Design), `Waitlist`. Calls `$initHomeAnimations(root)` on mount and its cleanup on unmount.
- `components/SiteHeader.vue`: fixed top glass navigation: logo (home), Features, Security and Support on desktop and mobile. The logo scrolls to the top when already on the homepage. TestFlight appears on every marketing page: a separate right-aligned pill on desktop, the fourth link inside the navigation pill on mobile. The waitlist and TestFlight links also remain in `Waitlist`; URLs live in `assets/content/links.js`.
- `components/Waitlist.vue`: "03 / Waitlist" (section id `waitlist`): "Glid is in Beta.", why we're making Glid ending with a waitlist invite for the App Store, the email form, a paragraph on the TestFlight build and getting in touch, then a "Join the Glid beta (TestFlight)" link, a "View the code on GitHub" link, a "View all Screens" link and a "Get in touch" mailto link, on the same layout as `HomeIntro`. Appears before the footer on every page. It initialises and cleans up its own animations; the homepage passes `animate="false"` because its page-wide animation scope already includes it. Waitlist navigation scrolls to the current page’s section. On the homepage it follows Design, so that section fully scrolls out.
- `server/api/waitlist.post.ts`: the sign-up endpoint. Adds the email to a Notion database (an Email-type `Email` property, and a name guessed from the address in the `Name` title column; duplicates are skipped) using `NUXT_NOTION_TOKEN` and `NUXT_NOTION_DATABASE_ID`, set in the host's environment (or a git-ignored `.env` locally). Without them it answers 503. Bots are caught by a hidden `website` field.
- `pages/screens.vue`: app screenshot gallery Its manifest is `assets/content/screens.json`; its sections follow the app's (Get started, Create, Import, Home, Receive, Send, Scan, Wallet manager, iCloud backup, Settings, Contacts, …); only the 372 referenced 630 × 1368 JPEGs live in `public/img/screens/`. No raw captures or standalone HTML are imported. Theme, colour and screenshot appearance controls are Vue state; the appearance preference is stored locally and never changes the website background. The gallery begins with Themes; only section navigation has anchors. The Screens body uses `#222`, with a background-colour transition on navigation and a reduced-motion fallback. Images reserve their dimensions and lazy-load. On mobile the section navigation is a dropdown beside the appearance switch. The desktop sidebar is sticky only within the gallery; the shared Waitlist and footer follow it.
- **Keep the copy in step with the app.** When the app gains or changes a feature, check every place that describes it: `assets/content/home.js` (features and design slides), `assets/content/faqs.js`, `pages/privacy.vue` (what is stored, and where), `public/llms.txt` and `utils/seo.js`. Currently: the app has contacts (a name saved against an address), and one encrypted iCloud backup holds all the wallets and the contacts (older per-wallet backups are still listed as "Older backups"). The privacy policy's "Last updated" date changes with it.
- `pages/support.vue`: support introduction and contact email, followed by `components/FaqAccordion.vue`. Every original FAQ is retained in `assets/content/faqs.js`, with additional getting-started and recovery questions. `/faqs` permanently redirects to `/support` through route rules. The accordion has a numbered layout, a directional hover fill and a 0.5s expo height animation, with one answer open at a time, keyboard buttons and reduced-motion support.
- `components/PlusGrid.vue`: the two fixed SVG plus marks; excluded on Features, Security, Support and Screens.
- `components/Slideshow.vue`: the pinned, scroll-driven slideshow, used for the homepage's "02 / Design" section (`id="design"`) and each group on Features. Each slide has an `image`, or a `video` with the `image` as its poster. Pass `labelledby` when the heading sits outside the component (the card label is then not a heading); a single slide has no progress bar. Images load eagerly at low priority, because covered slides are clipped and would otherwise lazy-load too late. The section is `(1 + (slides − 1) × perSlide + 2 × hold) × 100svh` tall with a sticky 100svh inner. Images use a wipe: each incoming slide's frame rises while its content is counter-translated so it stays still (transforms only, no repaint). Text slides cross-fade, and a progress bar (current slide number, fill, total) sits at the card bottom. On desktop the sticky panel scales up (`enterScale` → 1) as the section enters, and reverses on the way out (scales to `leaveScale` and fades from `leaveStart`). No snapping, and reversing is automatic. Where supported, it all runs as CSS animations on a view timeline of the section, with each element's range computed in the script from the `settings` object at the top. JS tracks the slide position from scroll: it drives video playback outside WebKit, and in browsers without scroll timelines it writes `--s` for CSS to derive the same motion from. Screens are `public/img/design/N.jpg` with `.avif` versions (`avifenc -q 80`); the homepage slides play `N.mp4` (muted, looping, inline) with `N.jpg` as the poster. Playback: each video plays at 60% uncovered and pauses at 40% (one at a time), and pauses while the section is off screen; visibility is `1 − |position − i|`, as IntersectionObserver can't see slides covering each other. Chrome etc.: each video loads once the section is within a screen of the viewport and the previous slide shows, holds on its first frame via a tiny seek, and restarts from 0:00 on each play. WebKit (desktop Safari and every iOS browser): that version made Safari take 10–20s to start each video, while plain autoplay was smooth, so WebKit videos start as plain autoplay (preload auto at mount), are paused on first play unless showing (holding their opening frame without a seek), and are then only played/paused: no seeks or reloads. `settings.safariRestart` (experimental) rewinds them only while fully covered. Reduced motion: posters only. Videos are used as provided: don't re-encode or compress them, and don't extract posters from them. The one allowed change is a lossless faststart remux (moves the index to the front so playback can start before the whole file downloads; video stream copied bit for bit): `ffmpeg -i in.mp4 -map 0 -c copy -movflags +faststart N.mp4`. The current 10-bit H.264 ("High 10") exports play smoothly in Safari and Chrome with plain autoplay; 8-bit H.264 or HEVC is the safer choice for broad hardware decoding.
- `pages/features.vue`: five groups from `assets/content/features.js`, each a title row (title and short `intro`) followed by a `Slideshow` of screenshots; the card repeats the group title. On mobile only the first paragraph of each feature shows, as on the homepage.
- `components/Features.vue`: the previous stacked-cards version of a feature group, currently unused. Desktop cards start at half the header’s top inset and stack in 5vw steps, leaving the first heading line visible. Numbers have independent clearance below the nav pill. Cards flow naturally on mobile. Each image is a separate screenshot from `public/img/screens/`, rounded and clipped inside a gradient container. `assets/scss/gradients.scss` supplies `.gradient__sky`, `.gradient__sunset`, `.gradient__graphite`, `.gradient__forest` and `.gradient__sand`, matching the Screens colour variants; `Slideshow.vue` uses these same classes, with `.gradient--light` for light variants. No inline gradient colours. IDs include the group ID to remain unique.
- `pages/security.vue`: an editorial page using the legal-page grid, with key storage, app locking, payment checks, encrypted backup, privacy, open-code and reporting sections. Keep its server description aligned with Privacy and its product status aligned with the current beta.
- `components/HomeBanner3D.vue`: the banner, with the WebGL phone. Tunables are in `phoneSettings`; `showLightingControls` opens a dev-only lighting panel (`PhoneLightingControls`, lazy-loaded). The "Now in beta" badge follows the `<h1>` in the DOM (kept out of the heading) and is placed with CSS: centred above on mobile, anchored above "yours" on desktop via anchor positioning (centred fallback).
- `components/HomeBanner.vue`: static-image version of the banner, not on the page; the fallback if the 3D phone ever needs dropping on mobile.
- `components/SiteFooter.vue`: copyright and links to Screens, Privacy, Terms and GitHub; primary navigation links are not repeated. Includes Light / Dark / Auto appearance buttons. Normal bottom spacing with safe-area clearance; no bottom-navigation reserve.
- `components/HomeIntro.vue`: section.
- `assets/content/home.js`: `features` copy, and `design` (its own copy, written to match each slide's screen recording, plus alt text, gradient theme names, optional light appearance and an optional `note` (a short aside under the copy, shown on mobile too); only the first paragraph shows on mobile, so it carries the main point).
- `plugins/home-animations.client.js`: all scroll effects, driven by attributes:
  - `data-splitting`: split into `.word` spans (Splitting inserts `.whitespace` spans between words).
  - `effect__textFade`: words fade in on scroll (container). Unsplit children marked `effect__fadeItem` (form fields, links) fade in with them, in document order.
  - `effect__titleRandom`: words appear in random order.
  - `effect__fadeOut2` (`HomeBanner3D`) / `effect__fadeOut` (`HomeBanner`): banner tagline fades out on scroll. CSS scroll timeline in `effects.scss` where supported, GSAP otherwise.
  - `.hover_effect` with an inner `<span>`: text-scramble hover (desktop only).
  GSAP sets inline `opacity` on `.word`, so don't style word opacity with CSS; use colour alpha if needed.
- `plugins/lenis.client.ts`: Lenis instance as `useNuxtApp().$lenis`, plus `$scrollToSection(id)`. Lenis's own anchor handling is off so URLs never gain a `#hash`: Waitlist clicks scroll on the current page; About and Design scroll directly on the homepage, or from other pages `router.push({ path: '/', state: { section } })` and the plugin scrolls there after `page:finish`. Old `/#section` links still work (handled once the app is ready, then the hash is stripped). It measures the target from the real scroll offset and calls `lenis.resize()` first, because Lenis's own scroll position and page-height limit can be stale after a page change or a browser hash jump.
- `assets/scss/`: global styles, loaded via `main.scss`:
  - `_variables.scss`: breakpoints `$break-s: 600px`, `$break-l: 1300px`. Import in components with `@use '~/assets/scss/variables' as *;`.
  - `typography.scss`: all type tokens and text classes (`.text-title`, `.text-large`, `.text-lead`, `.monospace`, …).
  - `layout.scss`: `.layout` grid (`__third` 33% / `__second` 66%, 3vw gutters), `.section` (+ `__grey`), `.block`, `.opacity__50`. Remove classes when the last use goes.
  - `main.scss`: root tokens: colours (`--bgcolor`, `--grey`, `--primarycolor`, `--card`, `--success` / `--error` for form feedback), `--radius` (small, e.g. nav pills), `--radius-l` (large cards), `--edge`.

## Standalone preview engine

- `/preview-engine` serves a separate static Vue app sourced from `standalone/preview-engine/`. It has its own HTML document, CSS, fonts, images, phone model and renderer. Do not import website components, styles or assets into it.
- `scripts/build-preview-engine.mjs` bundles it with Vite into ignored `public/preview-engine/`; npm predev/prebuild/pregenerate hooks run this automatically. After editing the tool during development, run `npm run build:preview-engine` and refresh.
- The original preview tool’s Scenes and Settings sections, scene playback and settings persistence/import/export are removed. All controls through Download PNG remain.
- It is unlinked and marked `noindex, nofollow`, with no sitemap or llms entry. It is accessible to anyone with the URL; there is no authentication.
- To remove it, delete its source folder and build script, generated public folder, package script hooks and preview-engine route rules.

## Site appearance

- `composables/useSiteAppearance.js` owns Light / Dark / Auto, shared across routes. Auto is the default and follows live system changes; explicit choices override the system. The preference persists in `localStorage` as `glid-site-appearance` and syncs between tabs. The site still works if storage is unavailable.
- A small head script applies the saved preference before CSS paints; CSS media queries provide Auto even before hydration. `app.vue` initialises the reactive controls and updates the browser theme colour.
- `assets/scss/main.scss` supplies light tokens (`#A5A5A5` background, `#000` text) and the original dark tokens. Use `--foreground-rgb` for translucent borders, `--nav-background` for white-text nav pills, and `--icon-filter` for white SVG icons that need to turn black. The homepage hero always keeps its original dark gradient and white headline. Screenshot artwork and gradient image containers do not change with site appearance.
- FAQ hover uses the original difference blend in dark mode; light mode uses a black fill behind the text, with white text and icons as the fill completes.
- The homepage Design text card explicitly keeps its original `#282828` background and white text in both modes. Its progress track and fill also retain their existing colours.
- Screens gallery appearance controls affect the app screenshots only; the footer controls the website. The gallery keeps `#222` in dark mode and uses `#A5A5A5` in light mode. The standalone Preview Engine remains independent.

## Code style

- Indent with tabs, displayed 4 wide (see `.editorconfig`). JSON, Markdown and YAML use 2 spaces.
- Vue SFC order: `<script setup>`, `<template>`, `<style lang="scss">` (scoped unless it must style global/JS-created nodes; reach JS-created nodes with `:deep()`).
- SCSS is nested BEM: one root block per component, children as `&__element`, modifiers as `&--modifier`, media queries nested inside the rule they change. No flat duplicate selectors.
- Reuse tokens and classes from `typography.scss` / `main.scss` before adding values. If a new size or colour repeats, add a token there.
- Keep comments short and about why, not what.
- Plain JS in most files; TypeScript where it's already used (`HomeBanner3D.vue`, `lenis.client.ts`, `nuxt.config.ts`).

## Design and layout rules

- The design source is a Figma file (desktop frame 1665px wide). Convert px to vw on desktop: `px / 1665 * 100`. Note the Figma px value in a comment where it helps.
- Desktop: size and position with `vw` / `svh` (not px). Small px floors via `max()` are fine for legibility, e.g. `max(13px, .935vw)`.
- Mobile (`max-width: $break-s`): px is fine; the Figma mobile frame is 402 × 874.
- Full-screen sticky sections must keep content clear of the fixed top nav (mobile: 50px navigation + `--edge` + top safe area). The footer does not reserve space for navigation.
- Prefer optimised image formats: ship `.avif` with a `<picture>` fallback to the original.
- Shared outer inset `--edge` (1.875vw desktop, 10px mobile) is used by the nav and plus marks; keep fixed UI aligned to it.
- When the design has small inconsistencies (near-identical font sizes, offsets), unify them onto one token rather than copying each value.
- Fonts: `--font-sans` (Helvetica stack) and `--font-mono` (Geist Mono, self-hosted). Figma sometimes says Helvetica Neue; use the project stack.

## Scroll animations and iOS Safari

- iOS Safari resizes the viewport as its toolbar shows and hides. JS scroll handlers (scroll events, `scrollY`, ScrollTrigger) can lag behind the real scroll during that resize, so scroll-linked motion jitters. Avoiding `vh` alone doesn't fix it.
- Build scroll-linked motion as CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`, `animation-range`), with the JS version as the fallback behind `CSS.supports(...)`. Supported from Safari 26 and Chrome 115; done this way so far for `Slideshow.vue` and the banner tagline fades (`effects.scss`, with GSAP fallback in `home-animations.client.js`).
- Use `svh` (or `lvh` for something that must cover the screen) for sizes; never `dvh`, `innerHeight` or `visualViewport.height` in scroll maths.
- WebGL (`HomeBanner3D`) can't use CSS timelines. Measure fixed elements relative to each other (e.g. the phone frame against the canvas), not against the viewport. The phone's scroll pose eases towards the scroll position (`phoneSettings.scroll.smoothing`, a time constant in seconds), which absorbs the uneven updates; if that's not enough, fall back to `HomeBanner` (static image) on mobile.

## Verifying locally

- Headless Chrome screenshots (`--screenshot` with `--virtual-time-budget`, page in an iframe for widths under 500px) are good for layout and for CSS scroll-timeline states after `scrollTo`.
- They can't verify JS scroll behaviour: no scroll events fire, and with `--dump-dom` no frames run (`requestAnimationFrame`, IntersectionObserver). Check scroll-driven JS and video playback in a real browser.

## SEO and accessibility

- One `<h1>` per page (homepage: the banner tagline). Section titles are `<h2>`, sub-items `<h3>`. Choose the tag for document structure and the class (`.text-title`, `.text-lead`) for looks.
- Sections use `aria-labelledby` pointing at their heading. Navigation goes in `<nav aria-label>`.
- Images need real `width`/`height` and meaningful `alt` (empty `alt` plus `aria-hidden` for decoration).
- Respect `prefers-reduced-motion` in any new animation.
- `utils/seo.js` is the page metadata registry and schema builder. `usePageSeo` adds each page’s canonical URL, social metadata and JSON-LD. The shared `Organization` and `WebSite` graph is emitted by `nuxt.config.ts`; the homepage adds `MobileApplication`, Support adds `FAQPage` generated from the same answer records used on screen, the screen gallery adds `CollectionPage`, and legal pages add `WebPage`. Keep stable entity IDs and describe the current build accurately (a TestFlight beta of a real wallet that uses real bitcoin: say so, with the "only what you can afford to lose" warning, and don't promise features that aren't built). Do not invent reviews, ratings, offers or unavailable app-store URLs.
- Prerender routes come from the metadata registry. When adding a page, update that registry, `public/sitemap.xml` and `public/llms.txt`. The sitemap lists canonical public pages only; no invented modification dates. `robots.txt` allows public content and excludes `/api/`; API responses also have an `X-Robots-Tag` header.
- Run `npm run build` followed by `npm run check:seo` to validate generated metadata, canonical URLs, JSON-LD, FAQ answer parity and discovery files. The checks are local validation, not Search Console or ranking verification.
- `llms.txt` is a concise discovery file, not a crawler permission file or a ranking guarantee. Keep its product status, licence wording and links current.

## Writing (site copy)

- British English (colours, organise), plain language, no crypto jargon or hype.
- Lowercase "bitcoin" for the currency, "Bitcoin" for the network/protocol, as in the existing copy.
- Short, calm sentences.
- Short headings (slide and section titles) use Title Case, e.g. "Make it Yours", "Payments Made Simple", "Glid is in Beta.". Full-sentence headlines (banner, intro) stay in sentence case.

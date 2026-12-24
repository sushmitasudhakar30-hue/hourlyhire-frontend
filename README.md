# HourlyHire — Public Website + Service Browsing

A complete, production-ready frontend for **HourlyHire**, a marketplace for hourly local help (cleaning, handyman repairs, moving, gardening, events, pet care, tutoring and beauty). Built with **React 18 + Vite**, **React Router**, plain **JavaScript/JSX**, semantic HTML, custom CSS and **Lucide icons** — no backend required.

> **Demo notice:** everything on this site is frontend-only. Service listings, reviews, pros, pricing and FAQs are realistic mock data in `src/data/`. Booking requests, contact messages and account access are validated and simulated entirely in the browser - they never leave the page, and every success message says so.

---

## Quick start

Requires **Node 18+** (developed on Node 26, npm 11).

```bash
npm install
npm run dev          # http://localhost:5173
```

If port 5173 is already taken by another project on your machine, pick another port:

```bash
npm run dev -- --port 5174 --strictPort   # http://localhost:5174
```

Other scripts:

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs oxlint over the project |

---

## Pages & routes

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | Intro preloader (first visit per session), 3D testimonial marquee hero, worker search entry, popular categories, browse services, How It Works, Why Choose, featured service, FAQ preview, CTA band; skeletons for data sections |
| `/about` | About Us | Origin story, values, how pros are vetted, stats, CTA |
| `/how-it-works` | How It Works | 3-step booking flow, trust & safety pillars, tabs for employers and workers |
| `/services` | Browse Services | Live search (`q`), category pills (`category`), sorting (`sort`), active filter chips, empty state, 14 services across 8 categories |
| `/services/:slug` | Service Details | Browse-only destination: gallery with thumbnails, description, what's included, good-to-know, service facts, pricing & availability summary, meet-your-pro, related services |
| `/faq` | FAQ | 12 questions in 4 topics, topic filter (`category`), search, quick-answer strip, FAQ accordion |
| `/contact` | Contact Us | Prefilled from service pages (`topic`, `service`), topic cards, validated form, support info |
| `/signin` | Account access (standalone) | Sign-in and create-account modes with a responsive account form, rendered as a full-page view without the public header or footer |
| `/terms` | Terms & Conditions | Sticky table of contents with scroll-spy, deep links such as `/terms#privacy` |
| `*` | Not found | Friendly 404 with popular destinations and category links |

Useful deep links:

- `/services?q=electrician` — search results from the homepage worker search
- `/services?category=cleaning&sort=price-low` — filtered + sorted catalogue
- `/faq?category=For%20workers` — a specific FAQ topic
- `/terms#privacy` — linked from the footer

---

## What works

**Navigation**
- Shared responsive header (top info bar, services mega-dropdown, primary nav, "Sign in" CTA) and footer on every page.
- Mobile slide-in menu (≤ 1024 px) with backdrop, Escape-to-close, body scroll lock, and auto-close on navigation or resize.
- React Router navigation with scroll restoration and smooth hash-anchor scrolling. Active nav states.
- The intro loading screen plays only on the first visit of a browsing session. A browser refresh on Home, Services, Sign In or any other route replaces that history entry with `/` before React Router mounts and renders Home immediately without replaying the intro.
- Internal React Router navigation never triggers the refresh redirect; direct links and back/forward history continue to work.
- Per-route browser tab titles and meta descriptions (`src/components/RouteMeta.jsx`), including dynamic service titles.

**Hero**
- Exact requested copy: *“Find the Right Help. Right When You Need It.”* + the supporting description, **Explore Services** (`/services`) and **Find Workers** (scrolls to the worker search) buttons.
- Modern CSS 3D testimonial marquee from `src/components/ui/3d-testimonails.jsx`: four angled vertical review columns, depth transform, floating review content, surrounding teal blur and pause-on-hover behavior. The testimonials are localized for Indian cities and use local avatar assets.
- The previous Three.js/WebGL diorama was removed from the hero and its runtime dependencies were uninstalled. This visual is lighter, loads immediately and still respects reduced motion.

**Search & browsing**
- Homepage worker search and quick-search chips → `/services?q=…`.
- Catalogue search, category pills, sort (recommended, highest rated, price low→high, price high→low, most reviewed), removable filter chips, clear-all, no-results empty state, and a "more ideas" strip when results are thin. State is kept in the URL, so links are shareable and browser back/forward works.
- Service cards open detail pages; every detail page is data-driven from `src/data/services.js` (14 services, 8 categories). The expected flow is Browse Services → click a service card → Service Details, which is the final destination.
- The Browse Services and Service Details experience is discovery-only: no "Book Now" / "Book This Service" CTAs, no booking forms, modals, confirmation screens or booking routes are exposed from these pages.

**Forms (demo only)**
- **Booking modal**: `src/components/BookingModal.jsx` is kept in the repository for the separate booking module, but it is not imported, rendered or opened anywhere in the public service-browsing flow.
- **Contact form**: topic cards sync with the subject select, URL prefill from service pages, inline validation (name, email, subject, message length, consent), sending state, personalised success screen, "Write another message" reset.
- **Footer**: compact navigation-only footer with brand, Explore / Popular services / Company & support columns, legal links and social icons. The newsletter signup and footer contact block were removed.
- Every form clearly states that submissions are simulated in the browser.

**FAQ**
- Accordion (single-open, collapses on second click, keyboard accessible via native buttons and `aria-expanded`/`aria-controls`).
- Topic tabs, live search with result counts, empty state with reset, hero “Popular” links and the quick-answer strip both jump to and open the matching question.

**Terms**
- 11 sections with a sticky table of contents. Clicking a TOC item scrolls to the section and highlights it; the active item follows manual scrolling; `#privacy` and other hashes work as deep links from other pages.

---

## Hero marquee: motion, fallbacks & accessibility

The hero visual is a plain CSS 3D marquee in `src/components/ui/hero-testimonials.jsx`, powered by the reusable `Marquee` primitive in `src/components/ui/3d-testimonails.jsx`.

- Four vertical columns are angled with CSS perspective to create a lightweight 3D effect.
- Each column pauses on hover/focus, and duplicate copies are marked `aria-hidden`.
- `prefers-reduced-motion: reduce` pauses the marquee while preserving the review content.
- No WebGL, remote textures or large 3D chunk is needed, so the hero is available immediately on mobile and low-power devices.

## Preloader & skeleton loading

**Home page intro (`src/components/Preloader.jsx`)**
- On a full page load of `/`, a full-screen deep-teal preloader shows the HourlyHire wordmark, the tagline *“Find the right help. Right when you need it.”* and a thin animated line loader (`src/components/ui/line-loader.jsx`, adapted from Uiverse.io by satyamchaudharydev, MIT — https://uiverse.io/satyamchaudharydev/red-cow-21).
- The line loader sweeps at 0.6s per cycle; after about 1.5 seconds the overlay fades out and the home page settles in. The page underneath is marked `inert` and `aria-hidden` while loading, and page scroll is locked until hand-over.
- The preloader plays only on the first website visit of a browsing session (on whichever route is opened first). As soon as the intro starts, a `hourlyhire:intro-seen` flag is saved in `sessionStorage` (`src/utils/introSession.js`); client-side navigation between pages never replays it.
- Refreshing the browser on any route redirects to Home via `history.replaceState` before the router mounts, and the intro is skipped on that reload even if the flag is missing (e.g. refreshing midway through the first intro). `src/App.jsx` detects genuine reloads with the Navigation Timing API, separate from React Router navigation.
- Closing the tab/window ends the session and clears `sessionStorage`, so the next browser session shows the intro again. If `sessionStorage` is unavailable, an in-memory fallback still prevents replaying the intro during the current page view.
- `prefers-reduced-motion: reduce` shortens the intro and removes the hand-over animation.

**Skeletons (`src/components/Skeletons.jsx`, `src/styles/skeleton.css`)**
- Skeleton placeholders mirror the real cards and layouts for: popular categories, browse services, the featured service, the services catalogue grid, and the service detail page (hero, gallery, content blocks and booking card).
- Demo data lives in local JS modules, so `src/hooks/useInitialLoading.js` simulates a short fetch window (650–1050 ms). Sections hold their skeletons until the preloader hands over via `src/context/ReadinessContext.js`, then swap in real content.
- While loading, sections expose `aria-busy="true"` and an `.sr-only` status message; placeholders themselves are `aria-hidden`. Route changes such as filtering the catalogue stay instant, while opening a different service page replays the skeleton.

## Frontend technology

The project uses React 18, JavaScript, JSX, semantic HTML and custom CSS. Vite provides the development/build workflow, React Router handles page navigation, and Lucide React provides icons. There is no TypeScript, Tailwind CSS, backend, database or authentication server in this frontend.

---

## Design system

- **Direction:** “warm precision” — deep forest/ink surfaces, ivory paper backgrounds, orange and gold accents, sage highlights.
- **Tokens** (`src/styles/tokens.css`): forest `#0C1714` / `#0B1512`, cream `#F7F3EB` / `#FFFDF8`, orange `#F46F3B`, gold `#F1BA63`, sage `#CFE0D6`, ink text `#1B2824`, muted `#66736D`, line `#E5DED2`.
- **Type:** Plus Jakarta Sans Variable (UI) and Instrument Serif italic (display accents), self-hosted via `@fontsource`, imported in `src/main.jsx` — no external font requests.
- **Layout:** CSS Grid/Flexbox with container widths, fluid `clamp()` type, breakpoints at 1180 / 1024 / 900 / 768 / 640 / 480 px. Verified with no horizontal overflow from 390 px to 1440 px.

---

## Project structure

```
HourlyHire-Public-Website/
├─ public/
│   ├─ favicon.svg
│   └─ images/            # categories, avatars, library (service + editorial photos)
├─ src/
│   ├─ main.jsx           # entry, font + stylesheet imports
│   ├─ App.jsx            # routes (React Router)
│   ├─ components/        # Header, Footer, Layout, Preloader, Skeletons, ServiceCard, BookingModal, …
│   │   └─ ui/            # LineLoader (Uiverse), 3D Marquee, Avatar, Card and hero composition
│   ├─ context/           # ReadinessContext (preloader → page hand-over state)
│   ├─ hooks/             # useInitialLoading (skeleton fetch window)
│   ├─ sections/          # Home page sections (Hero, WorkerSearch, PopularCategories, …)
│   ├─ pages/             # Home, About, HowItWorksPage, Services, ServiceDetails, FAQ, Contact, Terms, NotFound
│   ├─ data/
│   │   ├─ services.js    # 8 categories + 14 services, helpers, formatters
│   │   └─ content.js     # FAQs, steps, values, stats, testimonials, trust points
│   ├─ utils/             # category → icon mapping
│   └─ styles/            # tokens.css, layout.css, home.css, pages.css, line-loader.css, preloader.css, skeleton.css
├─ index.html
└─ vite.config.js
```

## Tech stack

React 18.3 · JavaScript/JSX · Vite 6 · React Router 6.30 · custom CSS · lucide-react · @fontsource (Plus Jakarta Sans Variable, Instrument Serif) · oxlint.

## Adding or editing content

- **Services / categories:** edit `src/data/services.js`. Each service carries `slug`, `title`, `category`, `price`, `rating`, `reviews`, `pros`, `replyTime`, `description`, `includes`, `goodToKnow`, `pro`, and an image set; routes, search index, filters and related services update automatically.
- **FAQs, steps, stats:** edit `src/data/content.js`. FAQ topic names are used as URL values (`/faq?category=…`).
- **Colors / radii / shadows / fonts:** edit the CSS custom properties at the top of `src/styles/tokens.css`.

## Known notes

- This project was developed while another local project (`hourlyhire-frontend`) was already serving on port **5173**, so the dev server here was run on **5174** (`npm run dev -- --port 5174 --strictPort`). Nothing in the code depends on the port.
- `playwright-core` is present only as a dev dependency for local automated checks; the app itself has no test or runtime dependency on it.

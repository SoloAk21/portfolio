# SoloAk: portfolio of Solomon Asefa

Personal site of Solomon Asefa, full stack developer and graphic designer in Addis Ababa, Ethiopia. English and Amharic, dark and light themes.

The 2026 redesign is called **"Developer from Addis"**: a dark, editorial page on a roasted-coffee ground, with an Ethiopian processional cross woven from particles as the one signature moment.

## Stack

| Area | Tools |
| --- | --- |
| Build | Vite 8, React 19 (JavaScript) |
| Styling | Tailwind CSS 4 (CSS-first `@theme`, OKLCH tokens in `src/styles/index.css`) |
| Motion | GSAP 3 (ScrollTrigger, SplitText) with `@gsap/react`, Lenis smooth scroll on GSAP's ticker |
| 3D | three + @react-three/fiber, lazy-loaded |
| i18n | i18next + react-i18next (`src/i18n/en.js`, `src/i18n/am.js`) |
| Contact | @emailjs/browser, loaded only when the form is sent |
| Fonts | Self-hosted Bricolage Grotesque, Instrument Sans and Noto Sans Ethiopic (Fontsource) |

## Features

- Preloader with name reveal (under 1.5 s), then the hero intro
- Hero: particle Ethiopian cross that assembles, parts around the pointer and unravels on scroll. Desktop gets WebGL; phones and low-power devices get a light 2D canvas; reduced motion gets a static drawing
- About: words light up as you scroll, WebGL ripple on the portrait (mouse only), count-up stats
- Stack: marquee rows grouped by Frontend, Backend, Database and Tools, with a pause button
- Work: pinned horizontal scroll on desktop, vertical stack on mobile, cursor-following colour reveal on covers
- Contact: validated EmailJS form with inline errors, success and failure states
- Footer: live Addis Ababa time, back to top
- Floating nav that hides on scroll down, full-screen mobile menu, EN / አማ switcher, theme toggle, follower cursor, scroll progress, grain
- `prefers-reduced-motion` turns off smooth scroll, pinning, scrubbing, GL and the preloader
- `lang`, title and description follow the language; Open Graph image, JSON-LD and favicons included

## Run it

```bash
npm install
cp .env.example .env   # fill in your EmailJS keys
npm run dev            # http://localhost:5173/portfolio/
npm run lint
npm run build && npm run preview
```

### Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template (receives `name`, `email`, `phone`, `message`) |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (the old `VITE_EMAILJS_USER_ID` still works) |
| `VITE_SITE_URL` | Optional absolute site URL for canonical and Open Graph tags |

The site is built for `/portfolio/` (GitHub Pages). To deploy at a domain root, change `BASE` in `vite.config.js` to `"/"`.

## Editing content

- Projects, socials, stats and the tool list: `src/data/site.js`. Search for `TODO(Solomon)` for anything still missing.
- Add a project screenshot to `public/assets/images/projects/` and set `image: "assets/images/projects/<file>.webp"`.
- UI text: `src/i18n/en.js` and `src/i18n/am.js`. Brand and tool names stay in English in both.
- Résumé: replace `public/assets/files/soloak-resume.pdf`.

## Design skills

`.claude/skills/` holds the design skills used for this redesign (frontend-design, GSAP, awwwards and jury, web-design-guidelines, and the three.js / R3F / motion set from claudedesignskills). Each was read before it was added.

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The site is served from /portfolio/ (GitHub Pages). Change `base` to "/"
// if you deploy to a root domain.
// Vercel serves the site at a domain root (portfolio.soloak.dev);
// GitHub Pages serves it under /portfolio/.
const ON_VERCEL = !!process.env.VERCEL;
const BASE = ON_VERCEL ? "/" : "/portfolio/";

// Absolute site URL for canonical and Open Graph tags. Set VITE_SITE_URL in
// .env (with a trailing slash) once the final domain is known.
function siteUrl(mode) {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return env.VITE_SITE_URL || (ON_VERCEL ? "https://portfolio.soloak.dev/" : `https://soloak21.github.io${BASE}`);
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl(mode)) },
  ],
  base: BASE,
  build: {
    target: "es2022",
    // three.js only loads with the lazy 3D scenes, so it gets its own chunk.
    chunkSizeWarningLimit: 1000,
  },
}));

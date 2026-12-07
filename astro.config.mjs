// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.solarmayorista.com",
  integrations: [icon(), sitemap()],
  image: {
    domains: [
      "firebasestorage.googleapis.com",
      "hebbkx1anhila5yf.public.blob.vercel-storage.com",
    ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});


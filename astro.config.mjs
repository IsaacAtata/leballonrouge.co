// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; 
import netlify from '@astrojs/netlify'; // Changed import

export default defineConfig({
  devToolbar: { enabled: false },
  output: 'server', 
  adapter: netlify(), // Changed to netlify()
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: ['.ngrok-free.dev'] }
  },
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: { prefixDefaultLocale: false }
  },
  integrations: []
});
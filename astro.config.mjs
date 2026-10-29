// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; 
import vercel from '@astrojs/vercel/serverless'; 

export default defineConfig({
  devToolbar: { enabled: false },
  output: 'server', 
  
  // ✅ Simple adapter call - NO runtime property
  adapter: vercel(), 
  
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
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dirección única de la página (canonical). Cambiar por el dominio propio cuando esté registrado.
  site: 'https://nexora-development-web.pages.dev',
  vite: { plugins: [tailwindcss()] },
});

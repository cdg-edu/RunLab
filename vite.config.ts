import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
  // GitHub Pages project sites are hosted below /<repository>/.
  base: '/RunLab/',
  plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: ['favicon.svg'], manifest: { name: 'RunLab Strength', short_name: 'RunLab', description: 'Entrenamiento de fuerza', theme_color: '#101815', background_color: '#101815', display: 'standalone', start_url: './', icons: [] }, workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] } })]
});

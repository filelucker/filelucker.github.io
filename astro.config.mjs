import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function featureChunkName(id) {
  const normalized = id.replace(/\\/g, '/');
  if (
    normalized.includes('/src/lib/game404/config/') ||
    normalized.endsWith('/src/lib/game404/core/rng.ts')
  ) {
    return 'game404-shared';
  }
  if (normalized.includes('/src/lib/game404/renderer/')) return 'game404-renderer';
  if (normalized.includes('/src/lib/game404/audio/')) return 'game404-audio';
  if (normalized.includes('/src/lib/game404/core/')) return 'game404-core';
  if (
    normalized.includes('/src/lib/game404/ui/') ||
    normalized.endsWith('/src/lib/game404/engine.ts') ||
    normalized.endsWith('/src/lib/game404/index.ts')
  ) {
    return 'game404-app';
  }
  if (normalized.includes('/src/lib/navigation/') || normalized.endsWith('/src/data/siteMeta.ts')) {
    return 'portfolio-nav';
  }
  if (normalized.includes('/src/lib/contact/')) return 'portfolio-contact';
  if (normalized.includes('/src/lib/overview/')) return 'portfolio-overview';
  return undefined;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://moniruz.dev',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: featureChunkName,
        },
      },
    },
  },
});

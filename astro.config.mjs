// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://tifacilitada.com',
  // O MDX só serve aos guias de aprofundamento (src/content/guias).
  // O `gfm` vai explícito: sem ele as tabelas do MDX saem como texto cru.
  integrations: [mdx({ gfm: true })],
  markdown: {
    shikiConfig: {
      // Tema claro, para o código acompanhar a página branca dos guias.
      theme: 'github-light',
    },
  },
});

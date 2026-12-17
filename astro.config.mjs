import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  vite: {
    preview: {
      allowedHosts: ['contain-grammar-dans-boston.trycloudflare.com']
    }
  },
  build: {
    inlineStylesheets: 'auto'
  }
});

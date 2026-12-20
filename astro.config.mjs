// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wiktorsojda.github.io',
  base: '/RWD_NST_26_27_SOJDA',
  // blog.astro -> blog.html (nazwy plików są stałe w wymaganiach)
  build: {
    format: 'file',
    // nigdy nie wstrzykuj <style> do HTML (K15)
    inlineStylesheets: 'never',
  },
  trailingSlash: 'ignore',
});

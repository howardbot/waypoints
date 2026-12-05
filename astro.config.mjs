import { defineConfig } from 'astro/config';

export default defineConfig({
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  // Keep HTML-aware whitespace: Astro 7's default ('jsx') would drop the spaces between inline
  // elements on separate lines, like the "·" separators in the footer.
  compressHTML: true,
});

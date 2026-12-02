// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.georgiademandletter.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

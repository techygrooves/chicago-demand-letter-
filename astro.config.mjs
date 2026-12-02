// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.chicagodemandletter.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

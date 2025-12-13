import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // ✅ 正确做法：使用 integrations
  site: 'https://Linzwcs.github.io', 
  integrations: [tailwind()],
});
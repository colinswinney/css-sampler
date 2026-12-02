// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

const google = fontProviders.google();

// https://astro.build/config
export default defineConfig({
  site: 'https://colinswinney.github.io',
  base: '/css-sampler',
  trailingSlash: 'ignore',
  fonts: [
    { provider: google, name: 'Geist', cssVariable: '--font-geist', weights: [400, 500, 600, 700], styles: ['normal'] },
    { provider: google, name: 'Geist Mono', cssVariable: '--font-geist-mono', weights: [400, 600], styles: ['normal'] },
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },
});

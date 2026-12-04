// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

const google = fontProviders.google();

// https://astro.build/config
export default defineConfig({
  site: 'https://colinswinney.github.io',
  base: '/css-sampler',
  trailingSlash: 'ignore',
  fonts: [
    {
      provider: google,
      name: 'Commissioner',
      cssVariable: '--font-commissioner',
      weights: ['100 900'],
      styles: ['normal'],
      options: { experimental: { variableAxis: { FLAR: [[0, 100]], VOLM: [[0, 100]] } } },
    },
    { provider: google, name: 'Atkinson Hyperlegible Mono', cssVariable: '--font-atkinson-mono', weights: ['400 700'], styles: ['normal'] },
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },
});

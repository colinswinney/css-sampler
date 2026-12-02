import baseCss from '../demos/_base.css?raw';
import { url } from './url';

const files = import.meta.glob<string>('../demos/*/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface DemoSource {
  css: string;
  html: string;
}

export { baseCss };

function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)![0].length),
  );
  return lines.map((line) => line.slice(indent)).join('\n');
}

export function getDemoSource(feature: string, slug: string): DemoSource {
  const raw = files[`../demos/${feature}/${slug}.html`];
  if (raw === undefined) {
    throw new Error(`Missing demo file src/demos/${feature}/${slug}.html`);
  }

  const styles: string[] = [];
  const html = raw.replace(/<style>([\s\S]*?)<\/style>\s*/g, (_, css: string) => {
    styles.push(dedent(css));
    return '';
  });

  return { css: styles.join('\n\n'), html: dedent(html) };
}

export function demoDocument(title: string, { css, html }: DemoSource): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script>
try {
  document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem('color-scheme') ?? 'light dark';
} catch {}
</script>
<link rel="icon" type="image/svg+xml" href="${url('/favicon.svg')}">
<title>${title.replace(/&/g, '&amp;').replace(/</g, '&lt;')} · CSS Sampler</title>
<style>
${baseCss}
</style>
<style>
${css}
</style>
</head>
<body>
${html}
</body>
</html>
`;
}

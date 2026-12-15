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
  /** Empty when the demo needs no JavaScript. */
  js: string;
  /** Attributes from the opening script tag, such as ` type="module"`. */
  jsAttributes: string;
  /** The text of the doc comment that opens the script, without its "Why JavaScript:" lead. */
  jsWhy: string;
}

export { baseCss };

function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)![0].length),
  );
  return lines.map((line) => line.slice(indent)).join('\n');
}

const WHY = /^\/\*\*\s*\*?\s*Why JavaScript:\s*([\s\S]*?)\s*\*\//;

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

  const scripts: { attributes: string; code: string }[] = [];
  const markup = html.replace(/<script([^>]*)>([\s\S]*?)<\/script>\s*/g, (_, attributes: string, code: string) => {
    scripts.push({ attributes, code: dedent(code) });
    return '';
  });
  if (new Set(scripts.map((script) => script.attributes)).size > 1) {
    throw new Error(`src/demos/${feature}/${slug}.html: use one kind of <script> tag`);
  }

  const js = scripts.map((script) => script.code).join('\n\n');
  const why = WHY.exec(js);
  if (js && !why) {
    throw new Error(
      `src/demos/${feature}/${slug}.html: start the script with a /** Why JavaScript: ... */ comment that says why CSS and HTML can't do the job`,
    );
  }

  if (why && why[1].split('`').length % 2 === 0) {
    throw new Error(`src/demos/${feature}/${slug}.html: pair every backtick in the Why JavaScript comment`);
  }

  return {
    css: styles.join('\n\n'),
    html: dedent(markup),
    js,
    jsAttributes: scripts[0]?.attributes ?? '',
    jsWhy: why ? why[1].replace(/\s*\n\s*\*\s?/g, ' ').trim() : '',
  };
}

export function demoDocument(title: string, { css, html, js, jsAttributes }: DemoSource): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="icon" type="image/svg+xml" href="${url('/favicon.svg')}">
<script>
try {
  const scheme = localStorage.getItem('color-scheme');
  document.querySelector('meta[name="color-scheme"]').content = scheme ?? 'light dark';
  if (scheme === 'light' || scheme === 'dark') {
    const icon = document.querySelector('link[rel="icon"]');
    icon.href = new URL('favicon-' + scheme + '.svg', icon.href).href;
  }
} catch {}
</script>
<link rel="apple-touch-icon" href="${url('/apple-touch-icon.png')}">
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
${js ? `<script${jsAttributes}>\n${js}\n</script>` : ''}
</body>
</html>
`;
}

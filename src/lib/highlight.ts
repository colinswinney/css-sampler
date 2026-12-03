import { codeToHtml, type DecorationItem } from 'shiki';

const themes = { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' } as const;

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Highlights code. For each custom property in `live`, the value of its first declaration is wrapped in a
 * `[data-live]` span, so the page can rewrite it when the matching control changes.
 */
export async function highlight(code: string, lang: 'css' | 'html' | 'js', live: string[] = []): Promise<string> {
  const decorations: DecorationItem[] = [];

  for (const prop of live) {
    const match = new RegExp(`${escapeRegExp(prop)}\\s*:\\s*([^;\\n]+);`).exec(code);
    if (!match) continue;
    const start = match.index + match[0].indexOf(match[1], prop.length);
    decorations.push({
      start,
      end: start + match[1].length,
      properties: { class: 'live-value', 'data-live': prop },
    });
  }

  return codeToHtml(code, { lang, themes, defaultColor: false, decorations });
}

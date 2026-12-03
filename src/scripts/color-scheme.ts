const KEY = 'color-scheme';
const EVENT = 'colorschemechange';
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function meta(): HTMLMetaElement {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!;
}

function systemScheme(): 'light' | 'dark' {
  return systemDark.matches ? 'dark' : 'light';
}

export function pageScheme(): 'light' | 'dark' {
  const content = meta().content;
  return content === 'light' || content === 'dark' ? content : systemScheme();
}

function setFavicon(stored: string | null) {
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!icon) return;
  // The default icon follows the system through its own media query; a pinned theme needs a fixed file.
  const file = stored === 'light' || stored === 'dark' ? `favicon-${stored}.svg` : 'favicon.svg';
  icon.href = new URL(file, icon.href).href;
}

function apply(stored: string | null) {
  meta().content = stored ?? 'light dark';
  setFavicon(stored);
  window.dispatchEvent(new Event(EVENT));
}

export function toggleColorScheme() {
  const target = pageScheme() === 'dark' ? 'light' : 'dark';
  // Matching the system means the user is undoing an override, so forget it rather than pin it.
  const stored = target === systemScheme() ? null : target;
  try {
    if (stored) localStorage.setItem(KEY, stored);
    else localStorage.removeItem(KEY);
  } catch {}
  apply(stored);
}

export function onColorSchemeChange(callback: () => void) {
  window.addEventListener(EVENT, callback);
  systemDark.addEventListener('change', callback);
}

window.addEventListener('storage', (event) => {
  if (event.key === KEY) apply(event.newValue);
});

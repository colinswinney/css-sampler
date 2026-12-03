import { onColorSchemeChange, pageScheme } from './color-scheme';

type Input = HTMLInputElement | HTMLSelectElement;

const PREVIEW_TIME = 5200;

// Safari does not pass the parent's color-scheme into iframes, so each frame gets its scheme set directly.
function sync(frame: HTMLIFrameElement) {
  const doc = frame.contentDocument;
  if (!doc?.documentElement || doc.URL === 'about:blank') return;

  const demo = frame.closest<HTMLElement>('[data-demo]');
  const choice = demo?.querySelector<HTMLInputElement>('input[data-scheme]:checked')?.value ?? 'page';
  const scheme = choice === 'page' ? pageScheme() : choice;
  doc.querySelector('meta[name="color-scheme"]')?.setAttribute('content', scheme);

  demo?.querySelectorAll<Input>('[data-prop]').forEach((input) => {
    doc.documentElement.style.setProperty(input.dataset.prop!, controlValue(input));
  });

  const paused = demo?.querySelector('[data-pause]')?.getAttribute('aria-pressed') === 'true';
  doc.documentElement.toggleAttribute('data-paused', paused);

  if (frame.hasAttribute('data-preview')) freezePreview(doc);
}

// Card previews sit beside text, so they show one still frame instead of looping, and open the first popover.
function freezePreview(doc: Document) {
  openFirstPopover(doc);
  doc.getAnimations().forEach((animation) => {
    // Scroll-driven animations follow their scroller, and their currentTime is a percentage, so a time in ms would throw.
    if (animation.timeline && 'source' in animation.timeline) return;
    animation.currentTime = PREVIEW_TIME;
    animation.pause();
  });
}

// Only a popover with an invoker in the markup opens: anchor positioning needs it as the source, and a script-filled popover is empty until clicked.
function openFirstPopover(doc: Document) {
  // sync runs again on every theme change, and opening the next popover would close the one already shown.
  if (!('showPopover' in HTMLElement.prototype) || doc.querySelector(':popover-open')) return;
  const popover = doc.querySelector<HTMLElement>('[popover]');
  const id = popover?.id && CSS.escape(popover.id);
  const source = id ? doc.querySelector<HTMLElement>(`[interestfor="${id}"], [popovertarget="${id}"]`) : null;
  if (!popover || !source) return;
  // Where interestfor does nothing, the feature page says the hint never opens, so the card must not show it either.
  if (source.hasAttribute('interestfor') && !('interestForElement' in HTMLButtonElement.prototype)) return;
  popover.showPopover({ source });
}

// Demos stack on narrow screens, so the frame height follows the content, never below the configured height.
function fit(frame: HTMLIFrameElement) {
  const doc = frame.contentDocument;
  const win = frame.contentWindow as (Window & typeof globalThis) | null;
  if (!doc?.body || !win || doc.URL === 'about:blank' || frame.hasAttribute('data-preview')) return;

  frame.dataset.minHeight ??= String(frame.clientHeight);
  const minHeight = Number(frame.dataset.minHeight);
  const content = [...doc.body.children];

  const measure = () => {
    // Resizing the frame resizes the demo's viewport, which ends a running view transition.
    if (doc.activeViewTransition) {
      doc.activeViewTransition.finished.then(measure);
      return;
    }
    // A modal dialog or open popover turns fixed only once it opens, so position is checked on every measure.
    const rects = content
      .filter((el) => win.getComputedStyle(el).position !== 'fixed')
      .map((el) => el.getBoundingClientRect())
      .filter((rect) => rect.height > 0);
    if (!rects.length) return;
    const style = win.getComputedStyle(doc.body);
    const needed =
      Math.max(...rects.map((rect) => rect.bottom)) -
      Math.min(...rects.map((rect) => rect.top)) +
      Number.parseFloat(style.paddingBlockStart) +
      Number.parseFloat(style.paddingBlockEnd);
    frame.style.blockSize = `${Math.ceil(Math.max(minHeight, needed))}px`;
  };

  const observer = new win.ResizeObserver(measure);
  content.forEach((el) => observer.observe(el));
}

function prepare(frame: HTMLIFrameElement) {
  sync(frame);
  fit(frame);
}

document.querySelectorAll<HTMLIFrameElement>('iframe[data-demo-frame]').forEach((frame) => {
  frame.addEventListener('load', () => prepare(frame));
  prepare(frame);
});

function frameFor(el: Element) {
  return el.closest('[data-demo]')?.querySelector<HTMLIFrameElement>('iframe[data-demo-frame]') ?? null;
}

function updateOutput(demo: HTMLElement, input: Input) {
  if (input.type !== 'range' && input.type !== 'color') return;
  const output = demo.querySelector<HTMLOutputElement>(`output[for="${input.id}"]`);
  if (output) output.value = controlValue(input);
}

document.addEventListener('input', (event) => {
  const input = event.target as Input;
  const frame = frameFor(input);
  if (!frame) return;

  const demo = input.closest<HTMLElement>('[data-demo]')!;
  updateOutput(demo, input);
  if (input.dataset.prop) updateCode(demo);
  sync(frame);
});

// Browsers restore control values on reload without an input event, so the readouts and CSS panel catch up here.
document.querySelectorAll<HTMLElement>('[data-demo]').forEach((demo) => {
  demo.querySelectorAll<Input>('[data-prop]').forEach((input) => updateOutput(demo, input));
  updateCode(demo);
});

function controlValue(input: Input) {
  return input.value + (input.dataset.unit ?? '');
}

// The CSS panel shows each control's current value in place of the default, and marks it as changed.
function updateCode(demo: HTMLElement) {
  let edited = false;
  demo.querySelectorAll<Input>('[data-prop]').forEach((input) => {
    const span = demo.querySelector<HTMLElement>(`[data-live="${CSS.escape(input.dataset.prop!)}"]`);
    if (!span) return;
    span.dataset.default ??= span.textContent ?? '';
    const value = controlValue(input);
    const changed = value !== span.dataset.default;
    if (span.textContent !== value) span.textContent = value;
    span.classList.toggle('changed', changed);
    edited ||= changed;
  });
  demo.querySelector('.edited')?.toggleAttribute('hidden', !edited);
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// CodePen gets the CSS with the current control values and the chosen demo theme.
document.addEventListener('submit', (event) => {
  const form = (event.target as Element).closest<HTMLFormElement>('[data-codepen]');
  const demo = form?.closest<HTMLElement>('[data-demo]');
  const field = form?.querySelector<HTMLInputElement>('input[name="data"]');
  if (!demo || !field) return;

  field.dataset.original ??= field.value;
  const data = JSON.parse(field.dataset.original);
  demo.querySelectorAll<Input>('[data-prop]').forEach((input) => {
    const pattern = new RegExp(`(${escapeRegExp(input.dataset.prop!)}\\s*:\\s*)[^;\\n]+;`);
    data.css = data.css.replace(pattern, `$1${controlValue(input)};`);
  });
  const scheme = demo.querySelector<HTMLInputElement>('input[data-scheme]:checked')?.value;
  if (scheme === 'light' || scheme === 'dark') data.head = `<meta name="color-scheme" content="${scheme}">`;
  field.value = JSON.stringify(data);
});

document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('[data-pause]');
  const frame = button && frameFor(button);
  if (!button || !frame) return;

  button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  sync(frame);
});

onColorSchemeChange(() => document.querySelectorAll<HTMLIFrameElement>('iframe[data-demo-frame]').forEach(sync));

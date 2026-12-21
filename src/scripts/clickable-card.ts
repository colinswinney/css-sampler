/**
 * Makes a whole card follow the link in its heading, or a table row follow the link in its row header, while its text can still be selected by dragging.
 *
 * A link stretched over the card blocks text selection, so a press on the card is
 * passed to the heading link instead: the "redundant click event" from Inclusive Components.
 * https://inclusive-components.design/cards/#theredundantclickevent
 *
 * The script marks each card with data attributes, and the hover styles key off them,
 * so a card only looks clickable once a press on it can navigate.
 */

const CARD_SELECTOR = '.is-clickable-card';
const PRIMARY_LINK_SELECTOR = 'h3 a, th[scope="row"] a';

/** Elements inside a card that handle their own press. */
const INTERACTIVE_SELECTOR = 'a, button, input, label, select, summary, textarea, [tabindex], [role="button"]';

/** A pointer that moved further than this was a scroll, a swipe or a drag, not a click. */
const MAX_POINTER_DISTANCE = 5;

/** The second press of a double-click on a card's padding leaves no selection, so it is caught by time instead. */
const REPEAT_PRESS_COOLDOWN = 500;

let pressStart: { card: HTMLElement; x: number; y: number } | undefined;
let lastActivation: { time: number; x: number; y: number } | undefined;

const cardFor = (event: PointerEvent) =>
  event.target instanceof Element ? event.target.closest<HTMLElement>(`${CARD_SELECTOR}[data-is-clickable-card]`) : null;

const distance = (a: { x: number; y: number }, event: PointerEvent) => Math.hypot(event.clientX - a.x, event.clientY - a.y);

for (const card of document.querySelectorAll<HTMLElement>(CARD_SELECTOR)) {
  const primary = card.querySelector<HTMLAnchorElement>(PRIMARY_LINK_SELECTOR);
  if (!primary) continue;
  card.setAttribute('data-is-clickable-card', '');
  primary.setAttribute('data-is-clickable-card-primary', '');
  for (const element of card.querySelectorAll(INTERACTIVE_SELECTOR)) {
    if (element !== primary) element.setAttribute('data-is-clickable-card-secondary', '');
  }
}

document.addEventListener(
  'pointerdown',
  (event) => {
    const card = cardFor(event);
    pressStart = card && event.button === 0 ? { card, x: event.clientX, y: event.clientY } : undefined;
  },
  { passive: true },
);

document.addEventListener('pointerup', (event) => {
  const start = pressStart;
  pressStart = undefined;
  if (!start || event.button !== 0 || cardFor(event) !== start.card) return;
  // Only controls inside the card count. The card can sit in a focusable scroller, such as the list view's table.
  const control = (event.target as Element).closest(INTERACTIVE_SELECTOR);
  if (control && start.card.contains(control)) return;
  if (distance(start, event) > MAX_POINTER_DISTANCE) return;
  if (!(getSelection()?.isCollapsed ?? true)) return;
  if (lastActivation && Date.now() - lastActivation.time < REPEAT_PRESS_COOLDOWN && distance(lastActivation, event) <= MAX_POINTER_DISTANCE) return;

  const primary = start.card.querySelector<HTMLAnchorElement>('[data-is-clickable-card-primary]');
  if (!primary) return;
  lastActivation = { time: Date.now(), x: event.clientX, y: event.clientY };

  // Browsers ignore the modifier keys on a dispatched click, so a press that asks for a new tab opens one here.
  if (event.ctrlKey || event.metaKey || event.shiftKey || primary.target === '_blank') {
    window.open(primary.href, '_blank', 'noopener');
    return;
  }
  primary.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
});

// On macOS, Ctrl+click opens the context menu, so that press is no click on the card.
for (const type of ['pointercancel', 'contextmenu']) {
  document.addEventListener(type, () => {
    pressStart = undefined;
  });
}

let current: ViewTransition | undefined;

/**
 * Runs a same-page view transition, or just the update when the browser has none or the user asks for less motion.
 * The kind goes on the root element so CSS can style each kind of transition.
 */
export function runTransition(kind: string, update: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.transition = kind;
  const transition = document.startViewTransition(update);
  current = transition;
  // A newer transition aborts this one before it is ready, which rejects ready. That is expected, not an error.
  transition.ready.catch(() => {});
  // A newer transition skips this one, and this one's end must not clear the newer one's kind.
  transition.finished.finally(() => {
    if (current !== transition) return;
    delete root.dataset.transition;
    current = undefined;
  });
  return transition;
}

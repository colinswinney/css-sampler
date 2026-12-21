---
title: element-scoped view transitions
syntax:
  - { text: view-transition-scope, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: all, kind: value }
webFeature: view-transitions-element-scoped
summary: Run a view transition on one element instead of the whole page. The rest of the page stays live, and several elements can animate at the same time.
mdn: https://developer.mozilla.org/en-US/docs/Web/API/Element/startViewTransition
supportsScript: "'startViewTransition' in Element.prototype"
tags: [css, javascript, animation]
names: ["view-transition-scope"]
audiences: [motion, ux]
demos:
  - slug: basics
    title: Two cards at once
    kind: basics
    description: "Each More about button calls `startViewTransition()` on its own card. Open one card, then the other while the first still moves, and both animate together. The dots above the cards light up while each card has a running transition, because the card matches `:active-view-transition`. Both cards use the same names, such as `avatar`, and that is fine: each transition only looks inside its own card. Swap the cards runs a document transition. Each card has `view-transition-scope: all`, so the document transition can't see the names inside the cards, and the duplicates don't clash. Set the scope to `none`, and the swap skips its transition because two elements share a name. Set the duration and the easing too."
    fallback: "Without element-scoped view transitions, each card opens and closes at once, and the dots never light up. Safari 18 and Firefox 144 support document transitions, but not `view-transition-scope`. So they see the duplicate names, skip the swap's transition, and swap the cards at once. The line beside the button says the transition was skipped. The controls change nothing there. Chrome 147 and Edge 147 support both features. Chrome 111 to 146 support document transitions only."
    height: 510
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 4, step: 0.1, value: 1.5, unit: s }
      - { type: select, prop: --easing, label: Easing, options: [ease-in-out, linear, ease-out, "cubic-bezier(0.3, 1.6, 0.5, 1)"], value: ease-in-out }
      - { type: select, prop: --scope, label: Card scope, options: [all, none], value: all }
  - slug: use-case
    title: Sort a list, keep the page live
    kind: use-case
    description: "Pick a sort order and the chores move to their new places. The list is the scope, and each item has `view-transition-name: match-element`, so it needs no name of its own. A document transition would block clicks on the whole page while it runs. This one only covers the list, so Pour a cup still works mid-sort. Set a long duration and try it."
    fallback: "Without element-scoped view transitions, the list sorts at once. The duration and the easing change nothing. Chrome 147 and Edge 147 support them. Safari and Firefox do not."
    height: 509
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 3, step: 0.1, value: 1, unit: s }
      - { type: select, prop: --easing, label: Easing, options: [ease-in-out, linear, ease-out, "cubic-bezier(0.3, 1.6, 0.5, 1)"], value: ease-in-out }
  - slug: slots
    title: Slot machine
    kind: creative
    description: "Each reel is its own scope, and all three run their transitions at once. Every reel names its symbol `symbol`, which would clash in a document transition. The reel clips its overflow, so the browser clips the symbols to the reel's edges. The transition pseudo-elements inherit from the reel, so a custom property on each reel makes the later reels roll for longer. Set the first reel's time and how much each next reel adds."
    fallback: "Without element-scoped view transitions, the symbols change at once and the result shows straight away. Both controls change nothing. Chrome 147 and Edge 147 support them. Safari and Firefox do not."
    height: 302
    controls:
      - { type: range, prop: --duration, label: First reel, min: 0.2, max: 2, step: 0.1, value: 0.8, unit: s }
      - { type: range, prop: --stagger, label: Each next reel adds, min: 0, max: 1, step: 0.1, value: 0.4, unit: s }
  - slug: flip-clock
    title: Flip clock
    kind: creative
    description: "Each digit is its own scope. Add time, and only the digits that change flip, each in its own transition. From 09:58, +10 minutes flips three digits at once. The old digit folds away, then the new one folds in. Pick the hinge: `x` folds top to bottom, `y` folds side to side, and `z` spins flat. Set the duration."
    fallback: "Without element-scoped view transitions, the digits change at once. The duration and the hinge change nothing. Chrome 147 and Edge 147 support them. Safari and Firefox do not."
    height: 210
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 2, step: 0.1, value: 0.6, unit: s }
      - { type: select, prop: --axis, label: Hinge, options: [x, y, z], value: x }
  - slug: chat
    title: Two chats at once
    kind: creative
    description: "Each thread is a scope with its own transition, so both phones can animate a new message at the same time. The bubbles use `match-element`. The new bubble has no old snapshot, so `:only-child` picks it out for its entrance. The update scrolls the thread to the new message, so older messages slide up and out of view. The thread scrolls, so every message stays in reach, and keyboard users can focus it to scroll. Pick how a new message arrives and set the duration."
    fallback: "Without element-scoped view transitions, each new message appears at once. The arrival and the duration change nothing. Chrome 147 and Edge 147 support them. Safari and Firefox do not."
    height: 342
    controls:
      - { type: select, prop: --arrive, label: New message, options: [pop, slide, drop], value: pop }
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 2, step: 0.1, value: 0.5, unit: s }
related: [view-transitions, view-transition-class, active-view-transition, cross-document-view-transitions]
further:
  - { title: "CSS View Transitions Level 2 spec", url: "https://drafts.csswg.org/css-view-transitions-2/" }
  - { title: "MDN: view-transition-scope", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-scope" }
  - { title: "Chrome for Developers: Element-scoped view transitions", url: "https://developer.chrome.com/docs/css-ui/view-transitions/element-scoped-view-transitions" }
---

A document view transition snapshots the whole page and draws the animation in a layer over all of it. While it runs, clicks on the page don't get through, and a second transition cancels the first. Call `startViewTransition()` on an element instead, and only that element and its contents take part.

### What changes inside a scope

- Names only need to be unique inside the scope. Two cards can both name their avatar `avatar`.
- The scope element takes part under the name `root`. If it changes size, it animates its own size.
- If the scope clips its overflow, the browser clips the moving parts to it.
- The `::view-transition` pseudo-elements hang off the scope element and inherit from it, so custom properties on the scope reach them.
- The scope matches `:active-view-transition` while its transition runs.

### Many at once

Separate scopes run their transitions at the same time, and the rest of the page keeps taking clicks. Calling `startViewTransition()` again on the same element skips the running transition, so catch the rejected `ready` promise.

`view-transition-name: match-element` names an element after the node itself. It suits lists, as long as the update moves the same nodes instead of rebuilding them. `view-transition-scope: all` stops an outer transition from seeing the names inside a component. It hides the component's own name too, so give the outer name to a wrapper.

### Plan for other browsers

Check for `'startViewTransition' in Element.prototype`, not for `document.startViewTransition`. Without it, run the update directly, and the element changes at once. Falling back to a document transition would block the rest of the page and stop transitions from running together.

Turn the animations off inside `@media (prefers-reduced-motion: reduce)`.

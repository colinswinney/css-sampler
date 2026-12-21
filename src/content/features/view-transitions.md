---
title: view transitions
syntax:
  - { text: view-transition-name, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: hero, kind: value }
  - { text: ";", kind: punctuation }
webFeature: view-transitions
summary: Animate between two states of a page with one function call. The browser snapshots the old and new views and morphs the elements you name.
mdn: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
supports: "(view-transition-name: none)"
tags: [css, javascript, animation]
names: ["view-transition-name", "startViewTransition()"]
audiences: [motion, ux]
demos:
  - slug: basics
    title: One call, four morphs
    kind: basics
    description: The button switches the card between a small and a large layout inside `document.startViewTransition()`. The avatar, name, role and bio each have a `view-transition-name`, so each one moves on its own. The card's own snapshot is hidden, and its `::view-transition-group` draws the border and shadow instead, so they resize cleanly behind the text. Set the duration and the easing.
    fallback: The card switches layout at once, with no animation.
    height: 440
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.1, max: 3, step: 0.1, value: 0.5, unit: s }
      - { type: select, prop: --easing, label: Easing, options: [ease-in-out, linear, ease-out, "cubic-bezier(0.3, 1.6, 0.5, 1)"], value: ease-in-out }
  - slug: use-case
    title: Filter a list
    kind: use-case
    description: Each item has a unique `view-transition-name` and a shared `view-transition-class`. Items that stay slide to their new spots. Items that leave or arrive have no partner in the other state, so `:only-child` picks them out for their own effect. Pick that effect and set the duration.
    fallback: The list updates at once, with no animation. The filter works the same.
    height: 400
    controls:
      - { type: select, prop: --leave, label: Leave effect, options: [shrink, fade, drop], value: shrink }
      - { type: range, prop: --duration, label: Duration, min: 0.1, max: 2, step: 0.05, value: 0.45, unit: s }
  - slug: shuffle
    title: Card shuffle
    kind: creative
    description: Shuffle moves the cards to new places in the DOM. The view transition group carries each card to its new spot while its image pair spins inside it. Drag the slider to set how many turns each card makes.
    fallback: The cards jump to their new places at once.
    height: 400
    controls:
      - { type: range, prop: --spins, label: Spins, min: 0, max: 3, value: 1 }
  - slug: lights-out
    title: Lights out
    kind: creative
    description: The old view stays still while the new one is revealed on top of it. A `clip-path` animation on `::view-transition-new(root)` grows the reveal from the light switch. Pick the shape of the reveal and how long it takes.
    fallback: The room switches between day and night at once.
    height: 440
    controls:
      - { type: select, prop: --reveal, label: Reveal shape, options: [circle, diamond, wipe], value: circle }
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 3, step: 0.1, value: 0.9, unit: s }
  - slug: gallery
    title: Picture to dialog
    kind: creative
    description: A thumbnail flies into a modal dialog and back. The name moves from the thumbnail to the dialog's picture inside the update, so only one element carries it at a time. Esc goes through the same transition. Set the duration and the mat color.
    fallback: The dialog opens and closes at once. Focus and Esc work the same.
    height: 520
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.1, max: 2, step: 0.05, value: 0.5, unit: s }
      - { type: color, prop: --mat, label: Mat color, value: "#f4ede0" }
related: [cross-document-view-transitions, view-transition-class, scroll-driven-animations, dialog]
further:
  - { title: "View Transitions spec", url: "https://drafts.csswg.org/css-view-transitions-1/" }
  - { title: "MDN: view-transition-name", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name" }
---

`document.startViewTransition()` takes a function that changes the page. The browser takes a snapshot, runs the function, takes another snapshot, and animates from one to the other. By default the whole page cross-fades.

### Name what should move

Give an element a `view-transition-name` and it gets its own animation. If an element with that name exists in both states, the browser moves and resizes it from the old spot to the new one. Each name must be unique on the page at any moment. If two elements share a name, the browser skips the animation.

Use `view-transition-class` to style many named elements at once, such as every item in a list.

### Style the snapshots

The animation runs on pseudo-elements in the top layer:

- `::view-transition-group(name)` moves and resizes.
- `::view-transition-old(name)` and `::view-transition-new(name)` are the two snapshots, which cross-fade.

They take normal CSS animations, so you can change the duration and easing or swap in your own keyframes. An element that only exists in one state is the only child of its image pair, so `:only-child` selects it.

### Plan for other browsers

View transitions are Baseline, but check for `document.startViewTransition` before calling it. Without it, run the update function directly. The page then changes at once, which is a safe result.

Snapshots don't move focus. If the update hides the focused element, move focus yourself. Turn the animations off inside `@media (prefers-reduced-motion: reduce)`.

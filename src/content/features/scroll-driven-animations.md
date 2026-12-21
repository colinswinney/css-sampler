---
title: scroll-driven animations
syntax:
  - { text: animation-timeline, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: view, kind: function }
  - { text: "()", kind: punctuation }
  - { text: ";", kind: punctuation }
webFeature: scroll-driven-animations
summary: Tie a CSS animation to scrolling instead of the clock. Progress bars, reveals and shrinking headers with no scroll listeners.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
supports: "(animation-timeline: view()) and (animation-range: entry)"
tags: [css, animation, scrolling]
names: ["animation-timeline", "scroll()", "view()"]
audiences: [motion]
demos:
  - slug: basics
    title: scroll() and view()
    kind: basics
    description: The bar at the top follows a scroll timeline, so it fills as the box scrolls. Each card follows its own view timeline, so it slides in as it enters the box. Drag the slider to choose how far into its entry a card finishes sliding in.
    fallback: The bar stays full width and the cards show at once, with no motion.
    height: 400
    controls:
      - { type: range, prop: --reveal, label: Card finishes at, min: 10, max: 100, step: 5, value: 60, unit: "%" }
      - { type: color, prop: --bar, label: Bar color, value: "#9d174d" }
  - slug: use-case
    title: Shrinking header
    kind: use-case
    description: A sticky header that shrinks, hides its tagline and gains a shadow over the first stretch of scrolling. `animation-range` in pixels sets how long that stretch is.
    fallback: The header stays full size, and the article scrolls under it as normal.
    height: 400
    controls:
      - { type: range, prop: --distance, label: Shrink over, min: 20, max: 300, step: 10, value: 120, unit: px }
  - slug: record-shelf
    title: Record shelf
    kind: creative
    description: A sideways shelf of records. Each one runs one animation across its whole trip through the shelf, so it turns toward you as it reaches the middle and away again as it leaves. Drag the slider to change the turn.
    fallback: The records sit flat in a row that scrolls sideways.
    height: 380
    controls:
      - { type: range, prop: --tilt, label: Tilt, min: 0, max: 75, value: 45, unit: deg }
  - slug: highlighter
    title: Highlighter pen
    kind: creative
    description: Each highlight is a background gradient whose width follows the phrase's own view timeline, so the ink sweeps across as you read. A highlight that wraps sweeps from one line into the next. Pick a marker for each theme and set how long the sweep takes.
    fallback: Every phrase shows fully highlighted from the start.
    height: 400
    controls:
      - { type: range, prop: --sweep, label: Sweep ends at, min: 15, max: 70, step: 5, value: 40, unit: "%" }
      - { type: color, prop: --marker-light, label: Marker in light theme, value: "#ffe066" }
      - { type: color, prop: --marker-dark, label: Marker in dark theme, value: "#7a1f5c" }
  - slug: progress-ring
    title: Progress ring
    kind: creative
    description: The recipe names its scroll timeline, and `timeline-scope` on the shared parent lets the ring beside it use that name. The ring animates a registered integer property, which fills a conic gradient. A short script copies the value into the text. Drag the slider to make the ring fill before the end.
    fallback: The ring stays empty and shows 0%.
    height: 400
    controls:
      - { type: range, prop: --full-at, label: Full at, min: 25, max: 100, step: 5, value: 100, unit: "%" }
      - { type: color, prop: --ring, label: Ring color, value: "#4479e0" }
related: [view-transitions, scroll-snap, prefers-reduced-motion, registered-custom-properties]
further:
  - { title: "Scroll-driven Animations spec", url: "https://drafts.csswg.org/scroll-animations-1/" }
  - { title: "MDN: animation-range", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range" }
---

A scroll-driven animation is a normal CSS animation with a different timeline. Set `animation-timeline` and the animation follows a scroll position instead of the clock. Scroll down and it plays forward. Scroll up and it plays backward.

### Two kinds of timeline

- `scroll()` follows how far a scroller has scrolled, from the top to the bottom. Use it for progress bars and anything tied to the whole page.
- `view()` follows one element on its trip through a scroller, from the moment it starts to enter until it has fully left. Use it for reveals and for effects on each item.

Both take an axis, such as `view(inline)` for a sideways scroller. To share a timeline between elements, name it with `scroll-timeline` or `view-timeline`. If the element that uses the name is not inside the element that sets it, add `timeline-scope` to a shared parent.

### Pick the part that matters

`animation-range` limits the animation to part of the timeline. On a view timeline, `entry` is the trip into the scroller, `exit` is the trip out, and `cover` is the whole trip. On a scroll timeline, lengths such as `0px 120px` work too.

Write `animation-timeline` and `animation-range` after the `animation` shorthand. The shorthand resets them. Set the duration to `auto`, because a scroll position has no length in seconds.

### Plan for other browsers

Scroll-driven animations are Baseline as of October 2026. Put the animation inside `@supports` and check `animation-range` too, because some older browsers support the timeline without the range. Without support the element shows in its normal, unanimated state, so make that state the readable one.

Scroll-linked motion can make some people unwell. Put these animations inside `@media (prefers-reduced-motion: no-preference)`.

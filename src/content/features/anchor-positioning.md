---
title: Anchor positioning
syntax:
  - { text: position-area, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: block-end, kind: value }
  - { text: ";", kind: punctuation }
webFeature: anchor-positioning
summary: Tie a positioned element to another element anywhere on the page. Tooltips, menus and labels follow their anchor, and flip to the other side when they run out of room.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Anchor_positioning
supports: "(position-area: block-end)"
tags: [css, layout, overlays]
names: ["anchor()", "position-area", "position-anchor", "anchor-name", "@position-try"]
audiences: [ux, engineering]
demos:
  - slug: basics
    title: One anchor, nine areas
    kind: basics
    description: "The note names its anchor with `position-anchor` and picks a cell of the grid around it with `position-area`. Move the anchor to an edge and `position-try-fallbacks` flips the note to the side that has room."
    fallback: The note sits in the top corner of the box and does not follow the anchor.
    height: 400
    controls:
      - { type: select, prop: --area, label: Position area, options: [block-start, block-end, inline-start, inline-end, block-start span-inline-end, block-end span-all, center], value: block-start }
      - { type: range, prop: --x, label: Anchor across, min: 0, max: 100, value: 50, unit: "%" }
      - { type: range, prop: --y, label: Anchor down, min: 0, max: 100, value: 50, unit: "%" }
  - slug: use-case
    title: Toolbar tooltips
    kind: use-case
    description: "Every tooltip asks to sit above its button. The top toolbar has no room above it, so `flip-block` moves those tooltips below. All the buttons share one anchor name, and `anchor-scope` keeps each tooltip on its own button. Hover or focus a button, and press Esc to hide its tooltip."
    fallback: The tooltips open below their buttons with plain absolute positioning, and never flip.
    height: 360
    controls:
      - { type: select, prop: --fallbacks, label: Fallbacks, options: [flip-block, none], value: flip-block }
  - slug: sliding-highlight
    title: Sliding highlight
    kind: creative
    description: "The checked radio's label takes the anchor name. One pseudo-element on the group reads that label's edges with `anchor()`, so it slides to whichever mood you pick. The padding is a `calc()` around each `anchor()` value."
    fallback: The checked label gets a pink fill of its own, with no slide.
    height: 300
    controls:
      - { type: range, prop: --pad, label: Highlight padding, min: 0, max: 10, value: 4, unit: px }
  - slug: speech-bubble
    title: Talking moon
    kind: creative
    description: The speech bubble is anchored to the moon. Move the moon toward an edge and the bubble flips to the side with room. An anchored container query sees which fallback is in use and moves the tail, so it still points at the moon.
    fallback: The bubble stays in the top corner of the sky and has no tail.
    height: 420
    controls:
      - { type: range, prop: --x, label: Moon across, min: 0, max: 100, value: 30, unit: "%" }
      - { type: range, prop: --y, label: Moon down, min: 0, max: 100, value: 70, unit: "%" }
  - slug: moon-calendar
    title: Moon calendar
    kind: creative
    description: "Pick a day to open its card. Every day button opens the same popover, and the button that opens it becomes its anchor. The list of positions puts the sides first. Set `position-try-order` to `most-width` and the card moves to whichever option is widest, usually below the day."
    fallback: The card opens in the middle of the frame as a normal popover.
    height: 520
    controls:
      - { type: select, prop: --order, label: Try order, options: [normal, most-width, most-height], value: normal }
related: [popover, customizable-select, container-anchor-position-queries, anchor-positioning-animations]
further:
  - { title: "CSS Anchor Positioning Module Level 1", url: "https://drafts.csswg.org/css-anchor-position-1/" }
  - { title: "MDN: position-try-order", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-order" }
---

Give an element a name with `anchor-name`. Any absolutely or fixed positioned element can then point at it with `position-anchor`, and place itself against it. The two elements do not need to be near each other in the DOM.

### Pick an area or read an edge

`position-area` is the quick way. It splits the space around the anchor into a 3×3 grid, and you pick a cell or a span of cells:

```css
.tooltip {
  position: fixed;
  position-anchor: --button;
  position-area: block-start;
}
```

For exact control, the `anchor()` function returns one edge of the anchor. Use it in the inset properties, and inside `calc()` if you want an offset:

```css
.highlight {
  inset-inline-start: calc(anchor(self-start) - 4px);
  inset-inline-end: calc(anchor(self-end) - 4px);
}
```

### Flip when there is no room

`position-try-fallbacks` lists other positions. The browser uses the first one that fits. `flip-block` and `flip-inline` mirror the current position, so you rarely need to write the fallbacks out. `position-try-order` can sort the list by which option has the most room.

### Popovers get an anchor for free

A popover opened with `popovertarget`, or with `showPopover({ source })`, uses its opener as its default anchor. Remember to reset the popover's default `inset` and `margin` inside your `@supports` block, or it stays centered.

### Plan for other browsers

Put the anchored layout inside `@supports (position-area: block-end)`. Outside it, give the element a plain position that still reads well, such as below its button.

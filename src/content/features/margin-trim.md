---
title: margin-trim
syntax:
  - { text: margin-trim, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: block, kind: value }
  - { text: ";", kind: punctuation }
webFeature: margin-trim
summary: "Remove the margins that children leave at the edges of a box. A card with padding often gets extra space at the top and bottom, from the margin of its first and last child. `margin-trim: block` drops those two margins, so the padding alone sets the space. You no longer need a `:first-child` rule for every element that might come first."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-trim
supports: "(margin-trim: block)"
tags: [css, layout, spacing]
names: ["margin-trim"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: Trim the edges
    kind: basics
    description: "The stripes show margin space, and the plain band inside the border is the padding. Each paragraph has the same margin above and below. Without a trim, the first and last margins add to the padding, so the box has more space at the top and bottom than at the sides. `block` trims both, `block-start` trims only the top one, and `block-end` only the bottom one. The margins between the paragraphs stay. Change the margin with each value."
    fallback: "The box keeps the first and last margins, so stripes show at the top and bottom with every `margin-trim` value. The margin control still works."
    height: 292
    controls:
      - { type: select, prop: --trim, label: margin-trim, options: [block, block-start, block-end, none], value: block }
      - { type: range, prop: --margin, label: Paragraph margin, min: 0, max: 2, step: 0.25, value: 1, unit: rem }
  - slug: use-case
    title: Cards with any content
    kind: use-case
    description: "Each card starts and ends with a different element: a heading, a paragraph or a list. All of them keep the browser's default margins. With `block`, each card trims the margin of whatever comes first and last, so the padding is the same on every side. With `none`, the first and last margins add to the padding, so every card has more space at the top and bottom than at the sides. Change the padding to compare."
    fallback: "Each card keeps the default margins of its first and last element, so the top and bottom have more space than the sides. The `margin-trim` select does nothing, and the padding control still works."
    height: 214
    controls:
      - { type: select, prop: --trim, label: margin-trim, options: [block, none], value: block }
      - { type: range, prop: --padding, label: Padding, min: 0.5, max: 2, step: 0.25, value: 1, unit: rem }
  - slug: speech-bubbles
    title: Speech bubbles
    kind: creative
    description: "The paragraph margins are in `em`, so they grow with the text. With `block`, each bubble stays snug at every text size. With `none`, an empty band opens at the top and bottom of each bubble, and it grows with the text too."
    fallback: "Each bubble keeps an empty band at the top and bottom, with every `margin-trim` value. The text size control still works."
    height: 252
    controls:
      - { type: select, prop: --trim, label: margin-trim, options: [block, none], value: block }
      - { type: range, prop: --size, label: Text size, min: 0.875, max: 1.375, step: 0.125, value: 1, unit: rem }
  - slug: receipt
    title: Receipt
    kind: creative
    description: "The heading and the last line sit inside sections. Their margins collapse through the sections to the edge of the receipt, and `margin-trim` removes them there too. `block-start` trims only the top, so the bottom keeps its space. `block-end` does the reverse. Change the space between sections, and the edges stay the same with `block`."
    fallback: "The receipt keeps the space above the heading and below the last line, with every `margin-trim` value. The space control still works."
    height: 279
    controls:
      - { type: select, prop: --trim, label: margin-trim, options: [block, block-start, block-end, none], value: block }
      - { type: range, prop: --space, label: Space between sections, min: 0.5, max: 2.5, step: 0.25, value: 1.25, unit: rem }
  - slug: poem
    title: Framed poem
    kind: creative
    description: "A double border makes the mat around the poem. The space between the two stanzas is a margin. With `block`, the mat is even on every side. With `none`, the stanza margins widen the mat at the top and bottom only. Change the stanza spacing."
    fallback: "The mat is wider at the top and bottom than at the sides, with every `margin-trim` value. The stanza control still works."
    height: 279
    controls:
      - { type: select, prop: --trim, label: margin-trim, options: [block, none], value: block }
      - { type: range, prop: --stanza, label: Stanza spacing, min: 0.5, max: 3, step: 0.25, value: 1.5, unit: rem }
related: [margin, padding, logical-properties, nth-child, display-flow-root]
further:
  - { title: "CSS Box Model Level 4: margin-trim", url: "https://drafts.csswg.org/css-box-4/#margin-trim" }
  - { title: "MDN: margin-trim", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-trim" }
  - { title: "WebKit Features in Safari 16.4", url: "https://webkit.org/blog/13966/webkit-features-in-safari-16-4/" }
---

`margin-trim` goes on the container, not on the children:

```css
.card {
  padding: 1.5rem;
  margin-trim: block;
}
```

The first child loses its top margin, and the last child loses its bottom margin. The margins between children stay.

### The old way

Before `margin-trim`, the fix was a rule for the edges:

```css
.card > :first-child { margin-block-start: 0; }
.card > :last-child { margin-block-end: 0; }
```

That rule misses margins that collapse through a wrapper, such as a heading inside a `<section>`. It also misses a hidden first child. The second child then shows first, but it keeps its margin. `margin-trim` handles both, because it trims whatever margin reaches the edge. The receipt demo shows a margin that collapses through.

### The values

- `block` trims the top and bottom margins in a horizontal writing mode.
- `block-start` and `block-end` trim one side each. You can give both, as `block-start block-end`.
- `none` is the default.

The spec also has `inline`, `inline-start` and `inline-end`. Chrome 159 and Safari 27.2 don't accept them.

### Where it works

Chrome 159 and Safari 27.2 trim margins only in a block container, such as a `<div>`, a `<section>` or a list. In a flex or grid container, `margin-trim: block` does nothing yet in either browser. A computed style still reports the original margin of a trimmed child. The trim changes the layout, not the value.

### Plan for other browsers

Chrome and Edge 155 and Safari 16.4 support `margin-trim`. Firefox does not yet. A browser without it shows the margins, so the box just has more space at the top and bottom. If that space matters, keep the old `:first-child` and `:last-child` rules inside `@supports not (margin-trim: block)`.

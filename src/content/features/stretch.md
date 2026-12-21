---
title: stretch
syntax:
  - { text: inline-size, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: stretch, kind: value }
  - { text: ";", kind: punctuation }
webFeature: stretch
summary: "Make a box fill its container, with its margins still inside. `width: 100%` ignores margins, so a box with a margin runs past the edge. `stretch` subtracts the margins for you. It works for `width` and `height`, for min and max sizes, and for boxes that don't fill by default, such as inputs, buttons, tables and images."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width
supports: "(width: stretch)"
tags: [css, layout, sizing]
names: ["stretch"]
audiences: [engineering]
demos:
  - slug: basics
    title: Fill, margins included
    kind: basics
    description: "The select sets both `inline-size` and `block-size` of the box. With `stretch`, the box fills the container and keeps its margin on every side. With `100%`, the box is as big as the container, so the margin pushes it past the edge. `auto` fills the width but not the height, and `fit-content` hugs the text. Change the margin with each size."
    fallback: "`stretch` acts like `auto`, so the box fills the width but is only as tall as its text. The other sizes and the margin still work. Chrome and Edge before 138, Safari before 27, and every Firefox version show this."
    height: 274
    controls:
      - { type: select, prop: --size, label: Size, options: [stretch, 100%, auto, fit-content], value: stretch }
      - { type: range, prop: --margin, label: Margin, min: 0, max: 3, step: 0.25, value: 1.5, unit: rem }
  - slug: use-case
    title: Form fields with a margin
    kind: use-case
    description: "The card has no padding, so the banner runs to its edges. The fields get a margin instead. An input, a select and a button are only as wide as their content by default. `inline-size: stretch` fills the row and keeps the margin. `100%` would need `calc(100% - 2 * margin)`, and it runs past the edge here. Change the inset, and the fields follow."
    fallback: "`stretch` acts like `auto`, so each field keeps its own width: the input is about 20 characters wide, and the select and button fit their text. The inset and the other options still work."
    height: 429
    controls:
      - { type: select, prop: --width, label: inline-size, options: [stretch, 100%, auto], value: stretch }
      - { type: range, prop: --inset, label: Inset, min: 0.5, max: 2.5, step: 0.25, value: 1.25, unit: rem }
  - slug: fish-tank
    title: Fish tank
    kind: creative
    description: "The water uses `block-size: stretch`, and its top margin is the air in the tank. `stretch` fills the glass up to the margin. With `100%`, the water is as tall as the tank, so the margin has no room, and the water reaches the brim. With `auto`, the water is only as deep as the fish and the sand. Let some air in."
    fallback: "`stretch` acts like `auto`, so a whole fish swims in shallow water at the bottom of the tank, on the sand. The water is too shallow to reach the air, so the air control does nothing. The 100% option still works."
    height: 306
    controls:
      - { type: select, prop: --fill, label: block-size, options: [stretch, 100%, auto], value: stretch }
      - { type: range, prop: --air, label: Air at the top, min: 0, max: 8, step: 0.5, value: 3, unit: rem }
  - slug: postcard
    title: Postcard
    kind: creative
    description: "The picture is 600px wide, wider than the card. `max-inline-size: 100%` is the usual fix, but the picture also has a margin, so it still runs past the right edge. `max-inline-size: stretch` subtracts the margin. The height stays `auto`, so the picture keeps its shape. Widen the margin."
    fallback: "`stretch` acts like `none`, so the picture keeps its full 600px width and the card cuts off its right side. The other options still work."
    height: 291
    controls:
      - { type: select, prop: --max, label: max-inline-size, options: [stretch, 100%, none], value: stretch }
      - { type: range, prop: --mat, label: Margin, min: 0, max: 3, step: 0.25, value: 1.5, unit: rem }
  - slug: departures
    title: Departure board
    kind: creative
    description: "A table is only as wide as its content by default. `inline-size: stretch` fills the board and keeps the margin on both sides. The board never needs to know its own width. Change the margin, then compare `stretch` with `100%` and `auto`."
    fallback: "`stretch` acts like `auto`, so the table is only as wide as its text. The margin and the other options still work."
    height: 317
    controls:
      - { type: select, prop: --width, label: inline-size, options: [stretch, 100%, auto], value: stretch }
      - { type: range, prop: --inset, label: Margin, min: 0, max: 2, step: 0.25, value: 1, unit: rem }
related: [width-height, min-max-width-height, fit-content, min-max-content, box-sizing, calc-size, field-sizing]
further:
  - { title: "MDN: width", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width" }
  - { title: "CSS Box Sizing Level 3: stretch", url: "https://drafts.csswg.org/css-sizing-3/#valdef-width-stretch" }
---

`stretch` sizes a box so that its margin box fills the container. You don't need to know the margins:

```css
button {
  inline-size: stretch;
  margin-inline: 1rem;
}
```

The button is as wide as its container, minus 1rem on each side.

### stretch or 100%

`100%` sets the box's own width to the container's width. A margin then adds to that, so the box runs past the edge. Before `stretch`, the fix was `calc(100% - 2rem)`, which repeats the margin. Padding and borders could push the box out too, unless you also set `box-sizing: border-box`. `stretch` counts the padding, the border and the margin for you.

### Where stretch matters

A block box such as a `<div>` already fills the width with `auto`. `stretch` helps where `auto` does not fill:

- Heights. `block-size: stretch` fills a parent with a fixed height, and keeps the margins. The fish tank uses this.
- Inputs, selects, buttons and tables. These fit their content by default.
- Images and other replaced elements. Use it in `max-inline-size` to cap an image at the space it has. The postcard does this.
- Absolutely positioned boxes and flex items.

It also works in `min-width`, `max-width`, `min-height` and `max-height`, and in their logical forms.

### Older names

Before the standard name, browsers shipped prefixed keywords. Chrome and Safari use `-webkit-fill-available`, and Firefox uses `-moz-available`. Firefox 159 also accepts `-webkit-fill-available` for widths and heights, but not in the min and max sizes. The demos here use only `stretch`, so Firefox shows the fallback.

### Plan for other browsers

Chrome 138 and Safari 27 support `stretch`. Firefox does not yet. A browser without it drops the declaration, so put the older keywords first:

```css
button {
  inline-size: -webkit-fill-available;
  inline-size: -moz-available;
  inline-size: stretch;
}
```

A plain fallback line does not protect a declaration that uses `var()`, such as `inline-size: var(--size)`. That declaration always parses. In a browser without `stretch`, the property then acts as if you had set it to `unset`, which is usually `auto`.

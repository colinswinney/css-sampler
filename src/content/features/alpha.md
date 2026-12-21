---
title: alpha()
syntax:
  - { text: alpha, kind: function }
  - { text: "(", kind: punctuation }
  - { text: from, kind: value }
  - { text: " ", kind: punctuation }
  - { text: currentColor, kind: value }
  - { text: " / ", kind: punctuation }
  - { text: 40%, kind: value }
  - { text: ")", kind: punctuation }
webFeature: alpha
summary: "Make any color see-through without touching anything else. `alpha(from var(--brand) / 40%)` keeps the color exactly as it is, in its own color space, and sets only its alpha. It works on custom properties and `currentColor`, whose channels you can't edit by hand."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/alpha
supports: "(color: alpha(from red / 50%))"
tags: [css, color]
names: ["alpha()"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: One color, three alphas
    kind: basics
    description: "Black and white stripes run behind each bar, so you can see what the color lets through. The top bar is the plain color. The middle bar uses `alpha()` with your value. The bottom bar starts from the middle one and halves its alpha with `calc(alpha / 2)`, because the `alpha` keyword is the origin's own alpha."
    fallback: "Only the top bar shows the color. The other two show the bare stripes, and the Alpha control does nothing. Chrome before 152, Firefox before 155 and Safari before 27 show this."
    height: 383
    controls:
      - { type: color, prop: --color, label: Color, value: "#2a6fdb" }
      - { type: range, prop: --a, label: Alpha, min: 0, max: 100, step: 5, value: 50, unit: "%" }
  - slug: use-case
    title: Lines that follow the text color
    kind: use-case
    description: "Every line and stripe in the table is `alpha(from currentColor / …)`. The chosen plan swaps its text and background colors. Its lines turn light on their own, because `currentColor` changes with the text. The demo theme switch flips them all again. Line alpha stays at 60% or more, so the lines keep 3:1 contrast next to striped and plain rows."
    fallback: "Lines use the full text color, and the rows have no stripes. Both controls do nothing."
    height: 309
    controls:
      - { type: range, prop: --line, label: Line alpha, min: 60, max: 100, step: 5, value: 70, unit: "%" }
      - { type: range, prop: --stripe, label: Stripe alpha, min: 0, max: 12, value: 6, unit: "%" }
  - slug: echo
    title: Echo
    kind: creative
    description: "Six text shadows trail the word. Each one starts from the shadow before it with `alpha(from var(--e1) / calc(alpha * var(--keep)))`. So the alpha shrinks by the same share at every step, and the whole trail comes from `currentColor`. Switch the demo theme, and the echoes follow the text."
    fallback: "The word shows with no echoes. Both controls do nothing."
    height: 260
    controls:
      - { type: range, prop: --keep, label: Each echo keeps, min: 0.3, max: 0.9, step: 0.05, value: 0.7 }
      - { type: range, prop: --step, label: Echo distance, min: 2, max: 10, value: 6, unit: px }
  - slug: mist
    title: Mountain mist
    kind: creative
    description: "All four ridges share one color. Each ridge farther back loses another share of alpha, so more of the sky shows through and the far hills fade into mist. Set Mist to 0, and the ridges merge into one shape."
    fallback: "All four ridges are solid, so they merge into one dark shape. Ridge color still works, but Mist does nothing."
    height: 414
    controls:
      - { type: color, prop: --ridge, label: Ridge color, value: "#24415c" }
      - { type: range, prop: --mist, label: Mist per ridge, min: 0, max: 30, value: 22, unit: "%" }
  - slug: ghosts
    title: Two ghosts
    kind: creative
    description: "Both ghosts fade by the same amount. The left one uses `opacity`, which fades the whole element, so its eyes fade too. The right one uses `alpha()` on its background color only, so its eyes stay solid."
    fallback: "The right ghost stays solid white. The left ghost still fades, because `opacity` works everywhere."
    height: 290
    controls:
      - { type: range, prop: --see, label: See-through, min: 10, max: 100, step: 5, value: 45, unit: "%" }
related: [relative-color, color-mix, currentcolor, opacity, light-dark]
further:
  - { title: "MDN: alpha()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/alpha" }
  - { title: "MDN: Using relative colors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Using_relative_colors" }
  - { title: "CSS Color Module Level 5: Relative alpha colors", url: "https://drafts.csswg.org/css-color-5/#relative-alpha" }
---

`alpha()` takes a color and changes only its alpha. The other channels stay as they are, and the result stays in the origin's color space:

```css
.card {
  border-color: alpha(from currentColor / 30%);
  background: alpha(from var(--brand) / 12%);
}
```

Write `from`, the origin color, a slash, then the new alpha. The slash is required: `alpha(from red)` is not valid.

### Why not just write rgba()?

`rgba()` needs the channels. A custom property or `currentColor` hides them, so before `alpha()` you needed relative color syntax:

```css
background: rgb(from var(--brand) r g b / 12%);
```

That still works, but it has two catches. You have to pick a function and list every channel. And the result converts to sRGB. `alpha()` keeps the origin's space, so an `oklch()` or `display-p3` brand color stays in that space:

```css
--brand: oklch(0.6 0.25 315);
background: alpha(from var(--brand) / 12%);
/* computes to oklch(0.6 0.25 315 / 0.12) */
```

### The alpha keyword

Inside `alpha()`, the keyword `alpha` is the origin's own alpha, as a number from 0 to 1. Use it to change the alpha by a share instead of setting it:

```css
--soft: alpha(from var(--brand) / 40%);
--softer: alpha(from var(--soft) / calc(alpha / 2)); /* 20% */
```

`none` is also allowed, as in any modern color function.

### alpha() or opacity?

`opacity` fades a whole element, with its text, borders and children. `alpha()` fades one color. Use it when only the background should be see-through, or when a border should be lighter than the text it sits next to. The ghosts demo shows both.

### currentColor makes lines that follow the text

`alpha(from currentColor / 30%)` is a lighter version of the text color. It updates wherever the text color changes: in dark mode, in an inverted card, in a link's hover state. The table demo uses it for every line and stripe, and none of them needs a dark mode rule.

### Plan for other browsers

Chrome 152, Edge 152, Firefox 155 and Safari 27 support `alpha()`. For older versions, put a fallback first and `alpha()` inside `@supports`. Relative color syntax works in all current browsers back to Chrome 125, Firefox 128 and Safari 18:

```css
.row {
  background: rgb(from var(--brand) r g b / 12%);
}

@supports (color: alpha(from red / 50%)) {
  .row {
    background: alpha(from var(--brand) / 12%);
  }
}
```

`color-mix()` with `transparent` gives the same color too, and it is supported back to 2023: `color-mix(in oklab, var(--brand) 12%, transparent)`.

Don't rely on a plain line before an `alpha()` declaration that uses `var()`. A declaration with `var()` always parses, so a browser without `alpha()` drops the plain line, then finds the `alpha()` value invalid. The color then falls back to its initial value, such as `transparent` for a background.

---
title: Relative color syntax
syntax:
  - { text: oklch, kind: function }
  - { text: "(", kind: punctuation }
  - { text: from, kind: value }
  - { text: " ", kind: punctuation }
  - { text: var, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--brand", kind: property }
  - { text: ") ", kind: punctuation }
  - { text: l c, kind: value }
  - { text: " ", kind: punctuation }
  - { text: calc, kind: function }
  - { text: "(", kind: punctuation }
  - { text: h + 180, kind: value }
  - { text: "))", kind: punctuation }
webFeature: relative-color
summary: "Build a new color from one you already have. Put `from` and an origin color inside any color function, then keep, change or replace each channel. One brand color can give you a lighter tint, a complement and a see-through version."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Using_relative_colors
supports: "(color: hsl(from red h s l))"
tags: [css, color]
names: ["from", "oklch(from …)"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: Six colors from one
    kind: basics
    description: "Pick a base color. Every other swatch starts from it with the `from` keyword, then changes one thing. `hsl()` adds or takes away lightness. `oklch()` turns the hue or cuts the chroma. `rgb()` keeps every channel and sets the alpha. Drag Hue turn to spin the second swatch around the color wheel."
    fallback: "Only the base swatch shows a color. The other five show gray hatching, and Hue turn does nothing. Chrome 119 to 124 and Safari 16.4 to 17.x support relative color in some functions but not in `hsl()`, so they show the hatching too."
    height: 446
    controls:
      - { type: color, prop: --base, label: Base color, value: "#2a6fdb" }
      - { type: range, prop: --turn, label: Hue turn, min: 0, max: 360, step: 10, value: 180 }
  - slug: use-case
    title: Button colors from one brand color
    kind: use-case
    description: "The badge, heading, buttons, border and card tint all start from one brand color. The demo uses `xyz-d65`, because its `y` channel is the luminance that contrast math uses. The solid button scales the brand color down to a luminance of 0.095, so white text on it reaches 7:1. The heading scales down to 0.05. In the dark theme, the heading mixes toward white instead. Pick any brand color, and every pair of text and background stays at 7:1 or more."
    fallback: "The card uses fixed dark gray and white, with no brand color. Both controls do nothing. Safari 16.4 to 17.x shows the same, because it supports relative color only in `lab()` and `oklab()`."
    height: 293
    controls:
      - { type: color, prop: --brand, label: Brand color, value: "#e0457b" }
      - { type: range, prop: --tint, label: Card tint, min: 5, max: 25, value: 15 }
  - slug: harmonies
    title: Color harmonies
    kind: creative
    description: "Each dot turns the base hue one more step: `oklch(from var(--base) l c calc(h + step * n))`. The ring behind the dots is a conic gradient from the base color back to itself, with `longer hue`, so it goes once around the wheel. Each dot sits on the ring where its hue is. Try 120 for a triad and 180 for a pair of complements."
    fallback: "Only the base dot has a color. The ring and the other dots show gray hatching. Chrome 119 to 121 and Safari 16.4 to 17.x show the same, because they lack relative `oklch()`."
    height: 485
    controls:
      - { type: color, prop: --base, label: Base color, value: "#2a9d8f" }
      - { type: select, prop: --step, label: Hue step, options: ["30", "60", "90", "120", "180"], value: "120" }
  - slug: neon
    title: Neon sign
    kind: creative
    description: "The tube, its glow and the light on the wall all start from one color. The tube mixes toward white in `xyz-d65` until its luminance reaches 0.6, so the letters stay above 7:1 on the dark wall, even in deep blue. The glow keeps the color and takes its alpha from the Glow control."
    fallback: "The sign is plain off-white text in an off-white frame, with no glow. Both controls do nothing. Chrome 119 to 121 and Safari 16.4 to 17.x show the same."
    height: 309
    controls:
      - { type: color, prop: --neon, label: Neon color, value: "#ff2d95" }
      - { type: range, prop: --glow, label: Glow, min: 0, max: 100, step: 5, value: 70, unit: "%" }
  - slug: faded-poster
    title: Sun-faded poster
    kind: creative
    description: "Every color on the poster passes through one `oklch()` rule. Each year in the sun raises its lightness, cuts its chroma and drifts its hue. The paper gets darker and more yellow, and the ink gets lighter. The title stays above 7:1 on the paper at every age."
    fallback: "The poster keeps its fresh colors at every age, and Years in the sun does nothing. Chrome 119 to 121 and Safari 16.4 to 17.x show the same."
    height: 436
    controls:
      - { type: range, prop: --years, label: Years in the sun, min: 0, max: 40, value: 15 }
related: [alpha, color-mix, contrast-color, light-dark, oklab, color-function, currentcolor]
further:
  - { title: "MDN: Using relative colors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Using_relative_colors" }
  - { title: "Chrome for Developers: CSS relative color syntax", url: "https://developer.chrome.com/blog/css-relative-color-syntax" }
  - { title: "MDN: oklch()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch" }
  - { title: "CSS Color Module Level 5: Relative colors", url: "https://drafts.csswg.org/css-color-5/#relative-colors" }
---

Relative color syntax makes a new color from an existing one. Write `from`, then the origin color, inside a color function. Each channel of the origin is then a keyword you can keep, change or replace:

```css
.button {
  background: var(--brand);
}

.button:hover {
  background: oklch(from var(--brand) calc(l - 0.1) c h);
}
```

The origin can be any color: a hex code, a named color, a custom property, `currentColor`, or another relative color.

### The channel keywords

The browser converts the origin into the function's color space. The channel names come from the function:

| Function | Channel keywords |
| --- | --- |
| `rgb()` | `r g b`, from 0 to 255 |
| `hsl()` | `h s l`, with `s` and `l` from 0 to 100 |
| `hwb()` | `h w b` |
| `lab()`, `oklab()` | `l a b` |
| `lch()`, `oklch()` | `l c h` |
| `color()` | `r g b` in a space such as `srgb`, or `x y z` in `xyz-d65` |

Every function also has `alpha`. The keywords are plain numbers, not percentages or angles. So write `calc(l + 20)` in `hsl()`, and `calc(h + 180)` in `oklch()`. In `oklch()`, `l` runs from 0 to 1.

You can mix keywords, numbers and `calc()`:

```css
--complement: oklch(from var(--brand) l c calc(h + 180));
--muted: oklch(from var(--brand) l calc(c * 0.3) h);
--fixed-lightness: oklch(from var(--brand) 0.75 c h);
--half: rgb(from var(--brand) r g b / 50%);
```

A hue past 360 wraps around, so `calc(h + 400)` is the same as `calc(h + 40)`. To change only the alpha, the shorter `alpha()` function does the same job, and it keeps the origin's color space.

### Pick the space that has the channel you need

Each space is good at a different change. `oklch()` keeps the hue steady while you change lightness or chroma, so it is the best place to turn a hue. `hsl()` lightness is easy to read, but it doesn't match what eyes see. Yellow at 50% looks much lighter than blue at 50%. Keep `l` between 0 and 100 yourself. Browsers no longer clamp a relative `hsl()` value, so `calc(l + 80)` can give a color past white.

`xyz-d65` is useful for contrast. Its `y` channel is the relative luminance that WCAG contrast uses. Scale `x`, `y` and `z` by the same number, and only the luminance changes:

```css
--to-solid: min(1, 0.095 / y);
--solid: color(from var(--brand) xyz-d65
  calc(x * var(--to-solid))
  calc(y * var(--to-solid))
  calc(z * var(--to-solid)));
```

That color has a luminance of 0.095 or less, so white text on it reaches 7:1. The button demo builds its whole palette this way. Mixing toward white works the same way in the other direction: move each channel toward the white point, which is `0.9505 1 1.089` in `xyz-d65`.

### Watch the gamut

A change in `oklch()` or `oklab()` can make a color that sRGB screens can't show. Browsers don't map those colors back into range yet. They clip each channel, so the color you see can shift in hue or lightness. Two habits help:

- Lower the chroma when you raise or lower the lightness a lot. The poster demo does this.
- For tints and shades, mix with white or black in `color-mix(in oklab, ...)`. A mix of two colors in range stays in range.

### Plan for other browsers

Chrome 125, Edge 125, Firefox 128 and Safari 18 support relative color in every color function. Some older versions support it in only a few:

- Safari 16.4 to 17.x: `lab()` and `oklab()` only.
- Chrome 119 to 121: `color()`, `lab()` and `lch()`.
- Chrome 122 to 124: also `oklab()`, `oklch()` and `rgb()`, but not `hsl()` or `hwb()`.

Test for the function you use. Put a fixed color first, and the relative color inside `@supports`:

```css
.tag {
  background: #1d1e24;
}

@supports (color: oklch(from red l c h)) {
  .tag {
    background: oklch(from var(--brand) 0.35 c h);
  }
}
```

A plain line before a relative color only helps when the relative color has no `var()` in it. A declaration with `var()` always parses. A browser without support then drops the plain line, and the color falls back to its initial value, such as `transparent` for a background. So keep any relative color with `var()` inside `@supports`.

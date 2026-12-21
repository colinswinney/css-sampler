---
title: contrast-color()
syntax:
  - { text: color, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: contrast-color, kind: function }
  - { text: "(", kind: punctuation }
  - { text: var, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--bg", kind: property }
  - { text: "));", kind: punctuation }
webFeature: contrast-color
summary: "Give the browser a background color, and `contrast-color()` returns black or white, whichever stands out more against it. Text stays readable on a color you don't know in advance, such as a brand color or a color a user picks."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color
supports: "(color: contrast-color(red))"
tags: [css, color, accessibility]
names: ["contrast-color()"]
audiences: [design, ux, engineering]
demos:
  - slug: basics
    title: Black or white text
    kind: basics
    description: "The panel's text color is `contrast-color()` of the panel's background. Pick any color. Light colors get black text and dark colors get white text. Neither one reaches 7:1 on a mid tone, so the demo makes mid tones a little lighter or darker first. The strip under the panel shows your exact color."
    fallback: The panel keeps the page's own colors, whatever color you pick. Only the strip shows your color.
    height: 400
    controls:
      - { type: color, prop: --bg, label: Background, value: "#ffd23f" }
  - slug: use-case
    title: Tags from a brand color
    kind: use-case
    description: "Each tag takes the brand color and turns its hue a little further. Lightness spread also makes the first tags darker and the last ones lighter. `contrast-color()` picks the text for every tag, so some tags get black text and others get white. Pick a brand color, then change the spread and the turn."
    fallback: The tags keep the page's own colors, and the brand color shows as a stripe on each tag's left edge.
    height: 340
    controls:
      - { type: color, prop: --brand, label: Brand color, value: "#d6246e" }
      - { type: range, prop: --spread, label: Lightness spread, min: 0, max: 15, value: 8 }
      - { type: range, prop: --turn, label: Hue turn, min: 0, max: 60, value: 20 }
  - slug: hsl-lightness
    title: HSL lightness is not luminance
    kind: creative
    description: "All six chips share one HSL lightness, but they are not equally light. At `50%`, yellow is nearly as light as white, and blue is darker than mid gray. `contrast-color()` measures the real luminance, so yellow and cyan get black text while blue gets white. Each label's background mixes the chip with the opposite of its text color, so the text stays at 7:1. Drag the lightness and watch each hue flip at a different point."
    fallback: Every label is white with dark text. The chips still change color.
    height: 400
    controls:
      - { type: range, prop: --lightness, label: HSL lightness, min: 0, max: 100, value: 50, unit: "%" }
      - { type: range, prop: --saturation, label: Saturation, min: 0, max: 100, value: 100, unit: "%" }
  - slug: battery
    title: Battery level
    kind: creative
    description: "The fill turns from dark red to amber to dark green as the charge goes up. The percentage sits on the fill, and `contrast-color()` picks its color. It is white near empty and near full, and black from about 15% to 85%. Drag the charge."
    fallback: The fill still changes color. The percentage sits on a white label with dark text.
    height: 300
    controls:
      - { type: range, prop: --charge, label: Charge, min: 0, max: 100, value: 64 }
  - slug: letter-tiles
    title: Letter tiles
    kind: creative
    description: "Each tile gets its own hue and lightness from its position, like letters cut from a magazine. `contrast-color()` picks black or white for every letter. Turn the hue, or shift the lightness to slide each tile past the point where its letter flips."
    fallback: Every tile is white with a dark letter and a colored border.
    height: 300
    controls:
      - { type: range, prop: --hue, label: Hue, min: 0, max: 360, value: 20 }
      - { type: range, prop: --shift, label: Lightness shift, min: 0, max: 100, value: 0 }
related: [relative-color, color-mix, light-dark, prefers-contrast, forced-colors, abs-sign]
further:
  - { title: "WebKit: How to have the browser pick a contrasting color in CSS", url: "https://webkit.org/blog/16929/contrast-color/" }
  - { title: "MDN: Using relative colors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Using_relative_colors" }
  - { title: "MDN: prefers-contrast", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast" }
  - { title: "WCAG 2.2: Understanding Contrast (Enhanced)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html" }
  - { title: "CSS Color Module Level 5: contrast-color()", url: "https://drafts.csswg.org/css-color-5/#contrast-color" }
---

`contrast-color()` takes one color and returns `black` or `white`. The browser picks the one with the higher contrast against that color. Use it for text, icons and borders that sit on a background you don't control.

```css
.tag {
  background: var(--brand);
  color: contrast-color(var(--brand));
}
```

Pass the background color in, and set the result on the foreground. The function is not for backgrounds: it only knows how to stand out against the color you give it.

### Where the switch happens

Current browsers compare the WCAG 2 contrast ratio of black and of white against the color. With that math, the two are equal at a relative luminance of about 0.18. Below that, white wins. Above it, black wins. In Chrome, a gray of `rgb(117 117 117)` gets white text and `rgb(118 118 118)` gets black text.

The spec does not fix this algorithm. It leaves the choice to the browser, and it advises browsers not to use plain WCAG 2 math, so the switch point may move in future.

### What it promises, and what it doesn't

The spec only asks for WCAG AA for large text, which is 3:1. With the WCAG 2 math that browsers use today, black or white always reaches at least 4.5:1, so the result also meets AA for normal text. Nothing promises 7:1, the AAA level. On mid tones near that 0.18 switch point, the better choice only reaches about 4.6:1.

To reach 7:1, keep the background out of the middle. Four of the demos on this page use relative color syntax in the XYZ color space, where `y` is the relative luminance. Dark mid tones scale down to a luminance of 0.095, and light mid tones mix toward white until they reach 0.31:

```css
--light: max(0, sign(y - 0.17913));
--lift: max(0, (0.31 - y) / max(0.01, 1 - y));
--dim: min(1, 0.095 / y);
--keep: (var(--light) * (1 - var(--lift)) + (1 - var(--light)) * var(--dim));
--white: (var(--light) * var(--lift));

--surface: color(from var(--bg) xyz-d65
  calc(x * var(--keep) + 0.9505 * var(--white))
  calc(y * var(--keep) + var(--white))
  calc(z * var(--keep) + 1.089 * var(--white)));
color: contrast-color(var(--surface));
```

This nudge depends on the 0.18 switch point that browsers use today. If a browser changes its algorithm, check your ratios again.

A color made in `oklch()` can fall outside sRGB. What a screen shows for it then depends on the screen's gamut, and so does its luminance. Clip it to sRGB yourself before the nudge, so the nudge and `contrast-color()` measure the color that every screen draws: `color(from var(--tag) srgb clamp(0, r, 1) clamp(0, g, 1) clamp(0, b, 1))`. The tags and letter tiles demos do this.

You can also leave the background alone and put the text on a small plate. Nest the function to get the other choice: `contrast-color(contrast-color(x))` is white when the text is black. Mixing the background with that color pushes the plate away from the text. The HSL lightness demo does this.

### Respect the user's contrast setting

`contrast-color()` does not read `prefers-contrast`. If your design has soft borders or muted text, strengthen them in `@media (prefers-contrast: more)`. The tags demo draws a border in the text color there.

### Plan for other browsers

Every current browser supports `contrast-color()`. An older browser drops a declaration it can't parse, and a plain line before it would then take over. But that only works when the declaration has no `var()` in it. A declaration with `var()` always parses, so the browser drops the plain line, and the text falls back to the inherited color.

So put the fixed colors first, and the colors that use `contrast-color()` inside `@supports`. Set the background there too, so the fallback text never sits on an unknown color:

```css
.tag {
  background: #ffffff;
  color: #1d1e24;
}

@supports (color: contrast-color(red)) {
  .tag {
    background: var(--brand);
    color: contrast-color(var(--brand));
  }
}
```

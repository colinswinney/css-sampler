---
title: corner-shape
syntax:
  - { text: corner-shape, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: bevel, kind: value }
  - { text: ";", kind: punctuation }
webFeature: corner-shape
summary: Bevels, scoops, notches and squircles from one property. Borders, shadows and outlines follow the new shape.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/corner-shape
supports: "(corner-shape: bevel)"
tags: [css, shapes, borders]
names: ["corner-shape"]
audiences: [design]
demos:
  - slug: basics
    title: One radius, seven shapes
    kind: basics
    description: "Every tile has the same `border-radius`. Only `corner-shape` is different. Drag the sliders to change the radius and the custom superellipse."
    fallback: Every tile shows normal rounded corners.
    height: 460
    controls:
      - { type: range, prop: --radius, label: Radius, min: 0, max: 60, value: 32, unit: px }
      - { type: range, prop: --k, label: Superellipse value, min: -4, max: 4, step: 0.1, value: 0.5 }
  - slug: use-case
    title: Price tags, badges and tickets
    kind: use-case
    description: "Small shaped details that used to need `clip-path` or SVG. Pick a shape for the badge, the price tag's point and the button. Tab to the button to see the focus outline follow it."
    fallback: The price tag becomes a rounded pill, and the ticket and badge get rounded corners. Nothing breaks.
    height: 480
    controls:
      - { type: select, prop: --detail-shape, label: Detail shape, options: [bevel, scoop, notch, squircle, round], value: bevel }
  - slug: morph
    title: One square, many shapes
    kind: creative
    description: "`corner-shape` can animate. With a `50%` radius, the same element moves from a square to a circle, a diamond and a star. Drag the slider to change the speed."
    fallback: "You see a spinning circle, because `border-radius: 50%` still applies."
    height: 420
    loops: true
    controls:
      - { type: range, prop: --speed, label: Morph duration, min: 2, max: 16, value: 8, unit: s }
  - slug: stickers
    title: Die-cut sticker sheet
    kind: creative
    description: Each sticker's thick white border is the die cut. It follows the bevel, scoop, squircle and notch corners, and the drop shadow does too. Drag the slider to change the cut.
    fallback: The stickers get round corners and round white borders. The star becomes a circle and the plus a rounded square.
    height: 440
    controls:
      - { type: range, prop: --cut, label: Die-cut width, min: 0, max: 14, value: 6, unit: px }
  - slug: retro-dialog
    title: 8-bit dialog box
    kind: creative
    description: "Small notch corners look like pixel steps. Two `box-shadow` rings follow the notches and make the classic double border, with no images."
    fallback: The dialog gets smooth rounded corners and loses the pixel look, but stays readable.
    height: 380
    controls:
      - { type: range, prop: --step, label: Step size, min: 4, max: 28, value: 12, unit: px }
related: [border-radius, clip-path, shape-function, border-shape]
further:
  - { title: "Bevel corners with corner-shape (Josh W. Comeau)", url: "https://www.joshwcomeau.com/css/bevel-corners/" }
  - { title: "CSS Borders and Box Decorations Level 4: corner shaping", url: "https://drafts.csswg.org/css-borders-4/#corner-shaping" }
---

`corner-shape` changes the curve of the corners that `border-radius` makes. The radius sets the size of the corner. The shape sets its form.

Before this property, a beveled button or a scooped ticket needed `clip-path` or an SVG. `clip-path` cuts off borders, shadows and focus outlines. With `corner-shape`, the border, background, `box-shadow` and `outline` all follow the new shape.

### The values

- `round` is the default curve.
- `squircle` is a smooth curve between a square and a circle, like app icons.
- `bevel` cuts the corner with a straight line.
- `scoop` curves inward.
- `notch` cuts a square step into the corner.
- `square` keeps a sharp corner, even with a radius set.
- `superellipse(n)` is the number behind all of these. `1` is round, `0` is bevel and `-1` is scoop.

The property takes one to four values in the same order as `border-radius`: top left, top right, bottom right and bottom left.

### Plan for other browsers

`corner-shape` needs a `border-radius` to have any effect. Browsers without support ignore the property and draw normal rounded corners. For most designs, that fallback is fine as it is. If a shape carries meaning, such as an arrow-shaped tag, check the design with rounded corners too.

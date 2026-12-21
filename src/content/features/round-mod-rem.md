---
title: round(), mod() and rem()
syntax:
  - { text: block-size, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: round, kind: function }
  - { text: "(", kind: punctuation }
  - { text: up, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: 37px, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: 8px, kind: value }
  - { text: ");", kind: punctuation }
webFeature: round-mod-rem
summary: "Three CSS math functions that work in steps. `round()` snaps a value to the nearest multiple of a step, and you choose which way it rounds. `mod()` and `rem()` return what is left over after a division."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/round
supports: "(width: round(up, 1px, 1px)) and (width: mod(3px, 2px))"
tags: [css, math]
names: ["round()", "mod()", "rem()"]
audiences: [engineering]
demos:
  - slug: basics
    title: Snap to a step
    kind: basics
    description: "The triangle marks the value and the dot marks `round()` of it. The table shows `round()`, `mod()` and `rem()` for the same value and step. Drag the value below 0 to see `mod()` and `rem()` give different answers. Pick a rounding strategy and change the step."
    fallback: The dot stays on the value, and every result shows a dash.
    height: 420
    controls:
      - { type: range, prop: --value, label: Value, min: -50, max: 50, value: -17 }
      - { type: range, prop: --step, label: Step, min: 2, max: 25, value: 10 }
      - { type: select, prop: --strategy, label: Strategy, options: [nearest, up, down, to-zero], value: nearest }
  - slug: use-case
    title: Keep text on the grid
    kind: use-case
    description: "The picture is 16:9, so its height follows the column width and is rarely a whole number of lines. `round(up, 56.25cqi, var(--line))` rounds the height up to a whole number of lines, so the text after it stays on the grid. One `--line` value sets the grid, the text and the rounding step. Pick a line height, then turn the snap off and change the column width to see the text drift off the lines."
    fallback: The picture keeps its exact 16:9 height, so the text after it can sit between the grid lines.
    height: 440
    controls:
      - { type: range, prop: --width, label: Column width, min: 50, max: 100, value: 82, unit: "%" }
      - { type: select, prop: --line, label: Line height, options: [20px, 24px, 32px], value: 24px }
      - { type: select, prop: --snap, label: Snap the picture, options: ["on", "off"], value: "on" }
  - slug: odometer
    title: Odometer
    kind: creative
    description: "Every wheel reads the same `--miles` number. `round(down)` drops the digits to the wheel's right, and `mod(…, 10)` keeps the last digit that is left. The wheel then slides its strip of digits to that number. Drag the miles."
    fallback: Every wheel shows 0. The miles are still written under the wheels.
    height: 300
    controls:
      - { type: range, prop: --miles, label: Miles, min: 0, max: 9999, value: 4086 }
  - slug: quilt
    title: Quilt
    kind: creative
    description: "Each square works out its own row with `round(up)` and its own column with `mod()`, using `sibling-index()`. Then `mod()` of the column plus the shifted row picks one of the colors. A shift of 0 makes stripes, and a shift of 1 with two colors makes a checkerboard. Change the columns, the colors and the shift."
    fallback: Every square has the same pink color.
    height: 440
    controls:
      - { type: range, prop: --columns, label: Columns, min: 3, max: 12, value: 6 }
      - { type: range, prop: --colors, label: Colors, min: 2, max: 6, value: 2 }
      - { type: range, prop: --shift, label: Row shift, min: 0, max: 4, value: 1 }
  - slug: pixel-bounce
    title: Pixel bounce
    kind: creative
    description: "The dashed outline moves smoothly. The orange block follows the same path, but `round(down)` snaps its position to the pixel grid. So the block jumps from cell to cell, like a sprite in an old video game. Make the pixels bigger or smaller."
    fallback: The orange block moves smoothly, on top of the dashed outline.
    height: 340
    loops: true
    controls:
      - { type: range, prop: --pixel, label: Pixel size, min: 1, max: 48, value: 16, unit: px }
related: [abs-sign, exp-functions, trig-functions, calc, sibling-count, registered-custom-properties]
further:
  - { title: "web.dev: The CSS stepped value math functions are now in Baseline 2024", url: "https://web.dev/blog/css-stepped-value-functions" }
  - { title: "MDN: mod()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/mod" }
  - { title: "MDN: rem()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/rem" }
  - { title: "CSS Values and Units Level 4: stepped value functions", url: "https://drafts.csswg.org/css-values-4/#round-func" }
---

`round()` snaps a value to a multiple of a step. `mod()` and `rem()` return the remainder after dividing one value by another. All three work with lengths, angles, times and plain numbers, as long as both values have the same type.

```css
.picture {
  block-size: round(up, 56.25cqi, 24px);
}
```

### Pick a rounding strategy

The first argument of `round()` says which way to round. Leave it out to get `nearest`.

- `nearest` picks the closer multiple. A value exactly halfway rounds up.
- `up` rounds toward positive infinity, so -17 becomes -10 with a step of 10.
- `down` rounds toward negative infinity, so -17 becomes -20.
- `to-zero` rounds toward zero, so -17 becomes -10 and 17 becomes 10.

The step is optional for numbers, and defaults to 1. A length or an angle always needs a step.

### mod() or rem()

The two functions give the same answer when both values are positive. They differ when one value is negative. `mod()` takes the sign of the step, and `rem()` takes the sign of the value:

```css
mod(-17, 10)  /* 3 */
rem(-17, 10)  /* -7 */
```

Use `mod()` for anything that wraps around, such as hues, angles or a list of colors. It always lands between 0 and the step.

### Plan for other browsers

Every current browser supports these functions. An older browser drops the whole declaration, so write a plain value first:

```css
block-size: 56.25cqi;
block-size: round(up, 56.25cqi, 24px);
```

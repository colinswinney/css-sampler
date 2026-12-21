---
title: pow(), sqrt(), hypot(), log() and exp()
syntax:
  - { text: font-size, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: calc, kind: function }
  - { text: "(1rem * ", kind: punctuation }
  - { text: pow, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "1.25", kind: value }
  - { text: ", ", kind: punctuation }
  - { text: "3", kind: value }
  - { text: "));", kind: punctuation }
webFeature: exp-functions
summary: Five CSS math functions for powers, roots and logarithms. Build a type scale from one ratio, size a chart by area, or measure the distance between two points, with no preprocessor or JavaScript.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/pow
supports: "(width: calc(pow(2, 2) * 1px))"
tags: [css, math, typography]
names: ["pow()", "sqrt()", "hypot()", "log()", "exp()"]
audiences: [engineering, design]
demos:
  - slug: basics
    title: Type scale
    kind: basics
    description: "Each size is the base size times `pow(ratio, n)`, where n is the step. Step 0 is body text, and each step up multiplies by the ratio once more. The page shows each size rounded to whole pixels. Pick a ratio and set the base size."
    fallback: Every line shows at the same size, and the pixel sizes are missing.
    height: 620
    controls:
      - { type: select, prop: --ratio, label: Ratio, options: ["1.125", "1.2", "1.25", "1.333", "1.414", "1.5", "1.618"], value: "1.25" }
      - { type: range, prop: --base, label: Base size in rem, min: 0.75, max: 1.5, step: 0.05, value: 1, unit: "" }
  - slug: use-case
    title: Bubble chart by area
    kind: use-case
    description: "People judge a circle by its area, not its width. So each bubble's width is the square root of its share of the top value, found with `sqrt()`. Switch to sizing by width and the apple bubble grows to 625 times the area of the fig bubble, though it sold only 25 times as many. Set the largest bubble size."
    fallback: Every bubble is the same size. The numbers under each bubble still give the values.
    height: 460
    controls:
      - { type: select, prop: --size-by, label: Size bubbles by, options: [area, width], value: area }
      - { type: range, prop: --max, label: Largest bubble, min: 6, max: 12, step: 0.5, value: 10, unit: rem }
  - slug: ripple
    title: Ripple
    kind: creative
    description: "Each dot knows its column and row. `hypot()` turns those into a straight-line distance from the center you pick. The distance sets the dot's size, its hue and its animation delay, so the wave spreads out in rings. Move the center and set the wave speed."
    fallback: The dots sit in an even grid, all the same size and color, and nothing moves.
    height: 480
    loops: true
    controls:
      - { type: range, prop: --cx, label: Center column, min: 1, max: 9, value: 5 }
      - { type: range, prop: --cy, label: Center row, min: 1, max: 9, value: 5 }
      - { type: range, prop: --speed, label: Delay per dot of distance, min: 40, max: 300, step: 10, value: 120, unit: ms }
  - slug: bounce
    title: Bounce trail
    kind: creative
    description: "Each bounce reaches `exp(-k × loss)` of the first height, where k counts the bounces. The time in the air goes with the square root of the height, so `sqrt()` sets each arc's width. Set the loss rate. At 0.35, each bounce keeps about 70% of the height before it."
    fallback: Every arc reaches the same height and width, and the percentages are missing.
    height: 400
    controls:
      - { type: range, prop: --loss, label: Loss rate, min: 0.05, max: 1, step: 0.05, value: 0.35 }
  - slug: planets
    title: Log scale
    kind: creative
    description: "On a linear scale, the four inner planets crowd together at the left. `log()` gives every doubling of distance the same length of bar, so each planet gets room. Slide from a linear scale to a log scale."
    fallback: The bars use a linear scale, whatever you set. The distances are still written next to each planet.
    height: 480
    controls:
      - { type: range, prop: --mix, label: Linear to log, min: 0, max: 1, step: 0.05, value: 1 }
related: [trig-functions, round-mod-rem, abs-sign, calc, custom-properties]
further:
  - { title: "CSS Values and Units Level 4: exponential functions", url: "https://drafts.csswg.org/css-values-4/#exponent-funcs" }
  - { title: "MDN: sqrt()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sqrt" }
  - { title: "MDN: hypot()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hypot" }
  - { title: "MDN: log()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/log" }
  - { title: "MDN: exp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/exp" }
---

CSS has five exponential functions. You can use each one anywhere `calc()` works:

- `pow(2, 3)` raises the first number to the power of the second. It returns 8.
- `sqrt(16)` returns the square root. It returns 4.
- `hypot(3, 4)` returns the length of a straight line from the point 0, 0 to the point 3, 4. It returns 5.
- `log(100, 10)` returns the logarithm, here 2. Leave out the second number to get the natural logarithm, with base *e*.
- `exp(1)` returns *e* to the power of the number. It returns about 2.718.

### A type scale from one ratio

A type scale multiplies the base size by the same ratio at each step. Before `pow()`, each size was a number worked out by hand or in a preprocessor. Now the step number is all you need:

```css
h2 {
  font-size: calc(1rem * pow(var(--ratio), 3));
}
```

Change `--ratio` and every size updates together. A negative step gives sizes smaller than the base.

### Units and types

`pow()`, `sqrt()`, `log()` and `exp()` take plain numbers and return a number. Multiply the result by a length to get a size, as in `calc(pow(1.25, 3) * 1rem)`. `hypot()` is different: it takes lengths too, as long as every argument has the same type. `hypot(30px, 40px)` returns `50px`.

### Plan for other browsers

Every major browser has supported these functions since December 2023. For older browsers, put the rules in `@supports (width: calc(pow(2, 2) * 1px))`. A fallback declaration before the new one is not enough when the value uses `var()`. The browser accepts any declaration with `var()` in it, so it never falls back to the earlier one.

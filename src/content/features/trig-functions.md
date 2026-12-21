---
title: Trigonometric functions
syntax:
  - { text: left, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: calc, kind: function }
  - { text: "(", kind: punctuation }
  - { text: cos, kind: function }
  - { text: "(", kind: punctuation }
  - { text: 60deg, kind: value }
  - { text: ") * ", kind: punctuation }
  - { text: 8rem, kind: value }
  - { text: ");", kind: punctuation }
webFeature: trig-functions
summary: "`sin()`, `cos()`, `tan()` and their inverses work inside any CSS calculation. Place things around a circle, draw waves, and point an element at a target with `atan2()`, all in CSS."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sin
supports: "(scale: sin(90deg))"
tags: [css, math, layout]
names: ["sin()", "cos()", "tan()", "atan2()"]
audiences: [engineering, design]
demos:
  - slug: basics
    title: A point on a circle
    kind: basics
    description: "The circle has a radius of `100px`. `cos()` of the angle gives the point's x distance from the center, and `sin()` gives its y distance. The page shows both numbers in pixels. Drag the angle and watch the two colored legs change."
    fallback: The point stays on the right at 0 degrees, and both readouts show a question mark.
    height: 380
    controls:
      - { type: range, prop: --angle, label: Angle, min: 0, max: 360, step: 5, value: 40, unit: deg }
  - slug: use-case
    title: Radial reaction picker
    kind: use-case
    description: "The picker is a `<details>` element, so it opens with a click, Enter or Space. Each reaction gets an equal share of the arc. `cos()` and `sin()` turn its angle and the radius into a position. Set the radius and how much of the circle the reactions use."
    fallback: The reactions sit in a row under the button.
    height: 420
    controls:
      - { type: range, prop: --radius, label: Radius, min: 5, max: 7, step: 0.25, value: 5.5, unit: rem }
      - { type: range, prop: --arc, label: Arc, min: 210, max: 360, step: 10, value: 360, unit: deg }
  - slug: clock
    title: Clock face
    kind: creative
    description: Each number sits at its own multiple of 30 degrees, placed with `sin()` and `cos()`. The sun marker uses the same math on the rim. The drop shadow takes its offset from `cos()` and `sin()` of the opposite angle, so it always falls away from the light. Set the time and move the light.
    fallback: The dial shows tick marks but no numbers. The shadow falls straight down and the sun is hidden.
    height: 420
    controls:
      - { type: range, prop: --h, label: Hour, min: 1, max: 12, value: 10 }
      - { type: range, prop: --m, label: Minute, min: 0, max: 55, step: 5, value: 10 }
      - { type: range, prop: --light, label: Light from, min: 0, max: 355, step: 5, value: 225, unit: deg }
  - slug: oscilloscope
    title: Oscilloscope
    kind: creative
    description: Each dot moves up or down by `sin()` of its `sibling-index()` times one step, minus a phase that keeps turning. Add the 3rd and 5th harmonics and the sine turns toward a square wave. Set the dots per wave and the size of each harmonic.
    fallback: The dots sit in a flat line across the screen.
    height: 340
    loops: true
    controls:
      - { type: range, prop: --length, label: Dots per wave, min: 6, max: 32, value: 16 }
      - { type: range, prop: --h3, label: 3rd harmonic, min: 0, max: 1, step: 0.05, value: 0 }
      - { type: range, prop: --h5, label: 5th harmonic, min: 0, max: 1, step: 0.05, value: 0 }
  - slug: eyes
    title: All eyes on the fly
    kind: creative
    description: "Each eye works out how far the fly is across and down from its own center. `atan2()` turns those two distances into an angle, and `rotate` turns the pupil to face it. Move the fly."
    fallback: Every eye looks straight to the right, whatever the fly does.
    height: 400
    controls:
      - { type: range, prop: --tx, label: Fly across, min: 0, max: 100, value: 78 }
      - { type: range, prop: --ty, label: Fly down, min: 0, max: 100, value: 22 }
related: [sibling-count, exp-functions, round-mod-rem, motion-path, registered-custom-properties]
further:
  - { title: "web.dev: Trigonometric functions in CSS", url: "https://web.dev/articles/css-trig-functions" }
  - { title: "CSS Values and Units Level 4: trigonometric functions", url: "https://drafts.csswg.org/css-values-4/#trig-funcs" }
  - { title: "MDN: atan2()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/atan2" }
---

CSS has seven trigonometric functions. `sin()`, `cos()` and `tan()` take an angle and return a number. `asin()`, `acos()`, `atan()` and `atan2()` go the other way and return an angle. They all work anywhere `calc()` works.

### Place things on a circle

To place a point on a circle, multiply the radius by `cos()` for x and by `sin()` for y:

```css
.item {
  translate:
    calc(cos(var(--angle)) * 8rem)
    calc(sin(var(--angle)) * 8rem);
}
```

An angle of `0deg` points right, and angles grow clockwise, because y grows down the screen. A clock starts at the top. For that, use `sin()` for x and minus `cos()` for y.

### Angles in, numbers out

`sin()` and `cos()` accept `deg`, `rad`, `grad` and `turn`. A plain number counts as radians. The result is a plain number, so multiply it by a length to get a distance. The constants `pi` and `e` also work inside any calculation.

### Point at something

`atan2(dy, dx)` returns the angle from one point to another. Give it the distance down and the distance across, in the same unit, and pass the result to `rotate`. Both arguments can also be plain numbers.

### Plan for other browsers

Every current browser supports these functions. In an older browser, a declaration with `sin()` is dropped, so a plain value before it takes over. That fails when the value also uses `var()`. The browser accepts any declaration with `var()` in it, so it never falls back to the earlier one. Put those rules in `@supports (scale: sin(90deg))` instead.

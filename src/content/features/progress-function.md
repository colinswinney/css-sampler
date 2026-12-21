---
title: progress()
syntax:
  - { text: "--grow", kind: property }
  - { text: ": ", kind: punctuation }
  - { text: progress, kind: function }
  - { text: "(", kind: punctuation }
  - { text: 100cqi, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: 18rem, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: 36rem, kind: value }
  - { text: ");", kind: punctuation }
webFeature: progress-function
summary: "Find where a value sits between a start and an end. `progress()` returns a number from 0 at the start to 1 at the end, and it never goes past either. Multiply it by any size, angle or color share to move one thing in step with another."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/progress
supports: "(width: calc(progress(1px, 0px, 2px) * 1px))"
tags: [css, math]
names: ["progress()"]
audiences: [engineering, motion]
demos:
  - slug: basics
    title: Where a value sits
    kind: basics
    description: "The pink block runs from start to end, and the triangle marks the value. `progress()` turns the value into a number from 0 to 1, and the bar shows that number. Drag the value past either end of the pink block. The result stops at 0 or 1, because `progress()` clamps it."
    fallback: "The bar stays empty and the result shows a dash. Chrome and Edge before 138, Firefox before 155 and Safari before 26 show this."
    height: 367
    controls:
      - { type: range, prop: --value, label: Value, min: -20, max: 120, value: 35 }
      - { type: range, prop: --start, label: Start, min: 0, max: 45, value: 20 }
      - { type: range, prop: --end, label: End, min: 55, max: 100, value: 80 }
  - slug: use-case
    title: Fluid heading
    kind: use-case
    description: "The heading is `1.25rem` in a column of `18rem`, and grows to `2.75rem` when the column is as wide as Full size at. `progress(100cqi, 18rem, var(--full-at))` gives the share, and `calc()` turns it into a font size and padding. The share stops at 0 and 1, so the heading never gets smaller or bigger than those two sizes. Change the column width, then move the point where the heading reaches full size."
    fallback: "A `clamp()` formula with the same sizes takes over, so the heading still grows with the column. Its slope is worked out by hand for `36rem`, so the Full size at select does nothing, and the share shows a dash."
    height: 279
    controls:
      - { type: range, prop: --width, label: Column width, min: 40, max: 100, value: 70, unit: "%" }
      - { type: select, prop: --full-at, label: Full size at, options: [28rem, 36rem, 44rem], value: 36rem }
  - slug: sunrise
    title: Sunrise
    kind: creative
    description: "One `--hour` value drives the whole scene. Each part reads it through its own window of time. The sky brightens over `progress(var(--hour), 5, 8)`. A glow rises near dawn and dusk. The sun follows `sin()` of the day's progress, so it climbs and sets in an arc. Drag the hour through a full day."
    fallback: "The sky stays at midday, with the sun at its highest point. The clock under the sky still shows the hour you pick."
    height: 310
    controls:
      - { type: range, prop: --hour, label: Hour, min: 0, max: 24, step: 0.25, value: 6.5 }
  - slug: dominoes
    title: Dominoes
    kind: creative
    description: "Domino n tips over while the push moves from n - 1 to n, using `progress(var(--push), sibling-index() - 1, sibling-index())`. Below n - 1 it stands, and above n it rests on the next one, because `progress()` stops at 0 and 1. The spacing sets how far each one leans before it hits its neighbor. Push the line over, one domino at a time."
    fallback: "Every domino stands upright. The count of fallen dominoes still changes with the push. Safari 26 and 26.1 have `progress()` but not `sibling-index()`, so they show the dominoes standing too."
    height: 211
    controls:
      - { type: range, prop: --push, label: Push, min: 0, max: 10, step: 0.1, value: 4.5 }
      - { type: range, prop: --spacing, label: Spacing, min: 1.5, max: 4, step: 0.25, value: 3 }
  - slug: parking
    title: Parking sensor
    kind: creative
    description: "A range can run backward. Here the start is the far distance and the end is the near one, so `progress()` grows as the car gets closer. Each bar lights over its own 30cm of the approach. The same trick picks the sensor word. `progress()` rounds to a whole number from 0 to 3, and a style query shows the matching word from the page. Drive the car toward the wall."
    fallback: "The car still moves and the gap still shows in centimeters. The bars stay dark and the sensor line shows a dash."
    height: 231
    controls:
      - { type: range, prop: --distance, label: Gap to the wall, min: 0, max: 200, value: 75, unit: "" }
related: [abs-sign, function, round-mod-rem, trig-functions, sibling-count, min-max-clamp, container-queries]
further:
  - { title: "MDN: progress()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/progress" }
  - { title: "CSS Values and Units Level 5: progress()", url: "https://drafts.csswg.org/css-values-5/#progress" }
---

`progress()` takes three values of the same type: a value, a start and an end. It returns how far the value has moved from the start toward the end, as a plain number:

```css
.card {
  --grow: progress(100cqi, 18rem, 36rem);
  font-size: calc(1.25rem + 1.5rem * var(--grow));
}
```

At a width of 18rem, `--grow` is 0. At 36rem it is 1. Halfway, at 27rem, it is 0.5.

### The result is clamped

`progress()` never returns less than 0 or more than 1. A value before the start gives 0, and a value past the end gives 1. So you don't need to wrap the result in `clamp()`. The dominoes demo relies on this. Each domino reads the same push, and only the one in its window moves.

### Lengths in, a number out

The three values can be numbers, lengths, angles, times or percentages, as long as they match. Container units and viewport units work too. The result is always a number, so you can multiply it by any type.

Without `progress()`, the same math divides one length by another and then clamps the result: `clamp(0, (100cqi - 18rem) / (36rem - 18rem), 1)`. Current Chrome, Firefox and WebKit builds accept that division in `calc()`, but older browsers don't. `progress()` says the same thing in one short call.

### Ranges can run backward

The start can be bigger than the end. Then the result grows as the value falls. The parking sensor uses `progress(var(--distance), 150, 30)`. It reads 0 when the car is 150cm away, and 1 at 30cm or closer.

### Mix colors and pick words

Multiply the result by `100%` to get a share for `color-mix()`, as the sunrise demo does. Round the result to a whole number, and a `@container style()` query can show one word out of a set. Every word is in the HTML. The parking sensor picks its beep words this way.

### Plan for other browsers

Every current browser supports `progress()`. In an older browser the whole declaration fails, so write a plain value first. For the fluid heading, the plain value can be a `clamp()` formula. You work out its slope by hand:

```css
h2 {
  font-size: clamp(1.25rem, 8.333cqi - 0.25rem, 2.75rem);
  font-size: calc(1.25rem + 1.5rem * progress(100cqi, 18rem, 36rem));
}
```

A plain fallback line does not protect a declaration that uses `var()`. Any declaration with `var()` parses, so the browser drops the line before it. Put those declarations inside `@supports (width: calc(progress(1px, 0px, 2px) * 1px))`.

---
title: sibling-count() and sibling-index()
syntax:
  - { text: width, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: calc, kind: function }
  - { text: "(100% / ", kind: punctuation }
  - { text: sibling-count, kind: function }
  - { text: "());", kind: punctuation }
webFeature: sibling-count
summary: Two CSS functions that return an element's position among its siblings and how many siblings there are. Stagger, fan out and color a list without `nth-child` rules or JavaScript.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-count
supports: "(top: calc(sibling-index() * 1px))"
tags: [css, math, layout, animation]
names: ["sibling-count()", "sibling-index()"]
audiences: [engineering, motion]
demos:
  - slug: basics
    title: Index and count
    kind: basics
    description: Each tile stores its own `sibling-index()` and `sibling-count()` in two registered properties, and takes a hue from the same numbers. A short script copies the two numbers into the tile's text. Add or remove tiles and every tile updates. Set the starting hue and how far the colors spread.
    fallback: Every tile has the same gray color and shows only its number.
    height: 400
    controls:
      - { type: range, prop: --start, label: Starting hue, min: 0, max: 360, value: 20, unit: deg }
      - { type: range, prop: --spread, label: Hue spread, min: 0, max: 360, value: 300, unit: deg }
  - slug: use-case
    title: Staggered list
    kind: use-case
    description: The button shows a list of notifications. Each item's `animation-delay` is its `sibling-index()` times one step, so the items arrive one after another. The list could hold 3 items or 30 with no extra CSS. Set the step.
    fallback: All the notifications slide in together, with no stagger.
    height: 420
    controls:
      - { type: range, prop: --step, label: Step, min: 0, max: 200, step: 10, value: 60, unit: ms }
  - slug: fan
    title: Fan of cards
    kind: creative
    description: Each card turns by its distance from the middle of the hand, which `sibling-index()` and `sibling-count()` give. Draw or play a card and the whole hand spreads out again. Set the angle between cards.
    fallback: The cards sit in a straight, overlapping row.
    height: 400
    controls:
      - { type: range, prop: --fan, label: Angle between cards, min: 0, max: 14, step: 0.5, value: 8, unit: deg }
  - slug: round-table
    title: Round table
    kind: creative
    description: Each guest takes an equal slice of the circle. The angle comes from `sibling-index()` and `sibling-count()`, and `cos()` and `sin()` turn it into a position. Add or remove guests and everyone moves round. Set how far the seats sit from the center and where the first seat starts.
    fallback: The guests sit in a row under the table.
    height: 460
    controls:
      - { type: range, prop: --reach, label: Seat distance, min: 55, max: 85, value: 78 }
      - { type: range, prop: --turn, label: First seat, min: 0, max: 360, step: 5, value: 0, unit: deg }
  - slug: wavy-word
    title: Wavy word
    kind: creative
    description: Each letter is its own element. Its hue comes from its share of the spread, and its delay from its index, so a wave runs through the word. Type a different word and the colors spread out to fit. Set the wave height and the hue spread.
    fallback: The letters sit in a straight line in the normal text color.
    height: 340
    loops: true
    controls:
      - { type: range, prop: --wave, label: Wave height, min: 0, max: 0.5, step: 0.05, value: 0.25, unit: em }
      - { type: range, prop: --spread, label: Hue spread, min: 0, max: 360, value: 300, unit: deg }
related: [nth-child-of, trig-functions, counters, container-style-queries]
further:
  - { title: "CSS Values Level 5: tree counting functions", url: "https://drafts.csswg.org/css-values-5/#tree-counting" }
  - { title: "MDN: sibling-index()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-index" }
---

`sibling-index()` returns an element's position among its siblings, starting at 1. `sibling-count()` returns how many siblings there are, the element included. Both return integers, so you can use them in any `calc()`.

### Replace nth-child loops

A staggered list used to need one `:nth-child()` rule per item, or JavaScript that wrote an index into each item. Now one rule covers any length:

```css
li {
  animation-delay: calc(sibling-index() * 60ms);
}
```

Divide by `sibling-count()` to share something between the items: a hue range, a circle, or the width of a row. Add or remove an item and the browser works the numbers out again.

### Use them on the element itself

The functions count the siblings of the element where they are computed. Set them on the items, not on the parent. A custom property that holds `sibling-index()` and is set on the item works, because the item computes its own value.

### Plan for other browsers

Wrap the rules in `@supports (top: calc(sibling-index() * 1px))`, and give the items a readable layout outside it. Use a plain number inside `@supports`, never `var()`. A `var()` makes any declaration parse, so the check would always pass.

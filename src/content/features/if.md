---
title: if()
syntax:
  - { text: if, kind: function }
  - { text: "(", kind: punctuation }
  - { text: style, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--size", kind: property }
  - { text: ": ", kind: punctuation }
  - { text: big, kind: value }
  - { text: "): ", kind: punctuation }
  - { text: 2rem, kind: value }
  - { text: "; ", kind: punctuation }
  - { text: else, kind: value }
  - { text: ": ", kind: punctuation }
  - { text: 1rem, kind: value }
  - { text: ")", kind: punctuation }
webFeature: if
summary: "Pick a value inside a single declaration. `if()` can test a custom property, a media feature or browser support, and an element can test its own custom properties."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/if
supports: "(color: if(else: red))"
tags: [css, custom-properties, conditionals]
names: ["if()"]
audiences: [engineering]
demos:
  - slug: basics
    title: Three kinds of test
    kind: basics
    description: "The badge uses all three tests. `style()` reads `--status` to pick the color, the icon and the word. `media(any-pointer: coarse)` adds padding on touch screens. `supports(corner-shape: squircle)` picks a larger radius where squircles work. Pick a status."
    fallback: The badge keeps its plain yellow "Running" look, whatever status you pick.
    height: 260
    controls:
      - { type: select, prop: --status, label: Status, options: [running, passing, failing], value: running }
  - slug: use-case
    title: Storage meter
    kind: use-case
    description: "One `--used` number drives the whole widget. Range tests such as `style(--used >= 90)` pick the bar color, the message and the upgrade button. The page holds all three messages, and `display: if()` shows the right one. Drag the amount."
    fallback: The bar still grows and shrinks, but it stays green and the first message stays.
    height: 380
    controls:
      - { type: range, prop: --used, label: GB used, min: 0, max: 100, value: 62 }
  - slug: day-night
    title: Day and night
    kind: creative
    description: "Each part of the scene reads `--hour`. The sky, the sun or moon, the stars, the lit windows and the greeting each pick their own value with `if()`, using `and` and `or` to join tests. Drag the hour."
    fallback: The sky stays blue and the sun still moves, but the colors, windows and greeting don't change.
    height: 480
    controls:
      - { type: range, prop: --hour, label: Hour, min: 0, max: 23, value: 14 }
  - slug: dance
    title: Dance moves
    kind: creative
    description: "`if()` picks the keyframes for `animation-name` and the easing to go with them. With reduced motion turned on, it picks a still pose for each move instead. Pick a move and a tempo."
    fallback: The word stands still in every move.
    height: 320
    loops: true
    controls:
      - { type: select, prop: --move, label: Move, options: [wave, bounce, spin, shimmy], value: wave }
      - { type: range, prop: --tempo, label: Tempo, min: 0.4, max: 1.6, step: 0.1, value: 0.9, unit: s }
  - slug: reviews
    title: Review wall
    kind: creative
    description: "Each card reads its rating from `data-rating` with a typed `attr()`. Then `style(--rating >= --good)` compares two custom properties, so every card decides for itself whether it is a top pick. Set the threshold."
    fallback: Every card looks the same, and the stars may not fill. The score is still written on each card.
    height: 520
    controls:
      - { type: range, prop: --good, label: Top pick at, min: 3, max: 5, step: 0.5, value: 4.5 }
related: [container-style-queries, style-query-range-syntax, attr, custom-properties, function]
further:
  - { title: "Chrome for Developers: CSS conditionals with if()", url: "https://developer.chrome.com/blog/if-article" }
  - { title: "CSS Values and Units Level 5: if()", url: "https://drafts.csswg.org/css-values-5/#if-notation" }
---

`if()` picks a value inside a single declaration. It lists conditions in order, each followed by a value, and the first one that matches wins. `else` matches when nothing before it does:

```css
.badge {
  background: if(
    style(--status: passing): #c8f0d2;
    style(--status: failing): #ffd4d4;
    else: #ffe9a8
  );
}
```

### Three kinds of test

- `style()` tests a custom property, such as `style(--status: passing)` or a range such as `style(--used >= 90)`. Both sides of a range can be custom properties.
- `media()` tests a media feature, such as `media(any-pointer: coarse)`.
- `supports()` tests browser support, such as `supports(corner-shape: squircle)`.

Join tests with `and`, `or` and `not`.

### if() or a style query

A container style query styles the children of the element that holds the custom property. `if()` reads the custom properties of the element it is on. One card can read its own `--rating` and style itself, with no wrapper needed.

### Plan for other browsers

A browser without `if()` drops the whole declaration. Write a plain value first and the `if()` version second, so other browsers keep the first:

```css
background: #ffe9a8;
background: if(style(--status: passing): #c8f0d2; else: #ffe9a8);
```

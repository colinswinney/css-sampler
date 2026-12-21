---
title: shape()
syntax:
  - { text: clip-path, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: shape, kind: function }
  - { text: "(", kind: punctuation }
  - { text: from 0 0, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: line to 100% 0, kind: value }
  - { text: ", …);", kind: punctuation }
summary: Draw any shape in CSS, with commands like `line`, `curve` and `arc`. It works like an SVG path, but each point can use `%`, `rem`, `calc()` and custom properties. So the shape follows the size of the box. Use it in `clip-path`, `shape-outside` and `offset-path`.
webFeature: shape-function
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape
supports: "(clip-path: shape(from 0 0, line to 100% 0))"
tags: [css, shapes]
names: ["shape()"]
audiences: [design]
demos:
  - slug: basics
    title: One edge, one command
    kind: basics
    description: "The dashed frame is the card's box. `clip-path` cuts the card along a `shape()` with four commands: from the top left, `hline` across, `vline` down, then one command for the bottom edge back to the left side. Pick that command. Each choice is a custom property, and the CSS panel shows the command it holds. `--slope` is a line to the bottom left corner. `--curve` and `--cubic` bend toward one or two control points. `--arc` follows part of a circle with a `30rem` radius and dips up into the card, and `--arc-cw` bulges down. The depth is in `rem`, so it stays the same when the card gets wider."
    fallback: The card is a plain rectangle that fills the dashed frame. The controls do nothing.
    height: 261
    controls:
      - { type: select, prop: --edge, label: Bottom edge, options: ["var(--curve)", "var(--cubic)", "var(--slope)", "var(--arc)", "var(--arc-cw)"], value: "var(--curve)" }
      - { type: range, prop: --depth, label: Depth, min: 0, max: 4, step: 0.25, value: 3, unit: rem }
  - slug: use-case
    title: Chat bubbles with a tail
    kind: use-case
    description: "Each bubble is one `shape()`: four arcs for the round corners and two lines for the tail. The corners and the tail are in `rem`, and the tail's place is a percentage of the bubble's width. So every bubble gets the same corners and tail, whatever its length. `clamp()` keeps the tail clear of the corners. The shadow is a `drop-shadow()` filter on the list item, because `clip-path` cuts off a `box-shadow`."
    fallback: The bubbles have round corners from `border-radius` and no tail. The controls do nothing.
    height: 353
    controls:
      - { type: range, prop: --tail-at, label: Tail position, min: 0, max: 100, value: 20, unit: "%" }
      - { type: range, prop: --tail, label: Tail size, min: 0.25, max: 1.5, step: 0.25, value: 0.75, unit: rem }
  - slug: jelly
    title: Jelly
    kind: creative
    description: "Four `curve` commands draw a circle. The wobble moves the top and bottom points in and the side points out, and it moves the control points to match, so the circle squashes. A keyframe swaps the values, so the jelly stretches tall. The browser blends between the two shapes, because both have the same commands in the same order. Set the wobble to 0 for a still circle."
    fallback: The jelly is a still circle from `border-radius`. The control does nothing.
    height: 304
    loops: true
    controls:
      - { type: range, prop: --wobble, label: Wobble, min: 0, max: 10, value: 7, unit: "%" }
  - slug: wrap
    title: Text around a hill
    kind: creative
    description: "The green hill is a float. One `shape()` is both its `clip-path` and its `shape-outside`, so the text wraps along the same curve that cuts the hill. Make the hill rounder, and the lines in the middle get shorter."
    fallback: "The hill keeps its curve, but Firefox 159 doesn't take `shape()` in `shape-outside`. There, the text wraps around the float's rectangle, so the lines beside the hill stay short. Browsers without `shape()` show a green rectangle."
    height: 392
    controls:
      - { type: range, prop: --bulge, label: Hill size, min: 10, max: 190, step: 10, value: 150, unit: "%" }
  - slug: coaster
    title: Roller coaster
    kind: creative
    description: "`offset-path` takes `shape()` too. The track is one `shape()` with a `hline`, two arcs for the loop and a curve for the hill. Each dot and the car sit at a distance along that path, and `offset-rotate: auto` turns the car to follow it. The loop's radius is in `rem`, so the loop stays round when the track gets narrower. The car stops at `99%`, because Chrome and Firefox wrap `100%` back to the start."
    fallback: The car sits on a flat line. The controls do nothing.
    height: 292
    controls:
      - { type: range, prop: --loop, label: Loop radius, min: 1.5, max: 3.5, step: 0.25, value: 3, unit: rem }
      - { type: range, prop: --at, label: Car position, min: 0, max: 99, value: 38, unit: "%" }
related: [path-shape, clip-path, shape-outside, motion-path, border-shape, corner-shape]
further:
  - { title: "MDN: shape()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape" }
  - { title: "CSS Shapes Level 1: the shape() function", url: "https://drafts.csswg.org/css-shapes-1/#shape-function" }
---

`shape()` draws a path with commands, like the `d` attribute of an SVG path. It is a basic shape, so it goes wherever `polygon()` or `circle()` go: in `clip-path`, `shape-outside` and `offset-path`.

```css
.card {
  clip-path: shape(
    from 0 0,
    hline to 100%,
    vline to calc(100% - 2rem),
    curve to 0 calc(100% - 2rem) with 50% 100%,
    close
  );
}
```

### Why not path()?

`path()` takes an SVG path string. Its numbers are pixels, so a shape for a 300px card is wrong on a 500px card. `shape()` takes CSS values. A point can be `100%`, `2rem`, `calc(100% - 2rem)` or `var(--tail)`. So one shape fits every size of box, and a custom property can change one point.

### The commands

The shape starts at the `from` point. Then each command draws from where the last one stopped.

- `line to` draws a straight line. `hline` draws only across, and `vline` only up or down.
- `curve to <point> with <control>` draws a curve that bends toward a control point. Add a second control point after a `/` for a cubic curve.
- `smooth to` draws a curve whose first control point mirrors the last one, so two curves join without a corner.
- `arc to <point> of <radius>` draws part of an ellipse. Add `cw` or `ccw` to pick the direction, and `large` for the long way around.
- `move to` lifts the pen and starts a new part of the shape.
- `close` draws a line back to the start.

`to` uses points in the box: `100% 0` is the top right corner. `by` uses a distance from the last point instead: `line by 2rem 0` moves 2rem to the right. In `clip-path`, percentages are of the border box by default.

### Animating

The browser can blend two `shape()` values when they have the same commands in the same order. Then each point and control point moves from one value to the other. The jelly demo uses that.

### In offset-path

In `offset-path`, percentages are of the containing block. In Chrome 159 and Firefox 159, `offset-distance: 100%` on a `shape()` wraps back to the start, as on a closed path, even without `close`. Safari 27.2 stops at the end of the path. Keep distances below 100% when the path is open.

### Plan for other browsers

`shape()` works in Chrome 135, Firefox 148 and Safari 18.4. Firefox 159 doesn't accept it in `shape-outside`, so text there wraps the float's box. Test that use on its own:

```css
@supports (shape-outside: shape(from 0 0, line to 100% 0)) {
  /* Firefox 159 skips this block. */
}
```

A browser without `shape()` drops the whole `clip-path` declaration, so the element stays a rectangle. Put the `shape()` inside `@supports` when the rectangle needs other styles, such as `border-radius` or less padding. Keep text away from the parts that get cut. `clip-path` also cuts off a `box-shadow` and a focus outline. Put the shadow on a parent as `filter: drop-shadow()`, and keep focusable controls outside the clipped element.

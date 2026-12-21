---
title: Motion path
syntax:
  - { text: offset-path, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: path, kind: function }
  - { text: "(", kind: punctuation }
  - { text: '"M 0 0 C …"', kind: value }
  - { text: ");", kind: punctuation }
webFeature: motion-path
summary: "Move an element along a path of your own. `offset-path` draws the path, `offset-distance` says how far along the element sits, and `offset-rotate` says which way it faces."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-path
supports: '(offset-path: path("M 0 0 L 1 1"))'
tags: [css, animation, shapes]
names: ["offset-path", "offset-distance"]
audiences: [motion]
demos:
  - slug: basics
    title: Along a path
    kind: basics
    description: "`offset-path: path()` gives the arrow the same curve as the dotted line. `offset-distance` moves it from `0%` at the start to `100%` at the end. `offset-rotate: auto` turns it to face along the curve, and `reverse` turns it to face back. An angle such as `0deg` keeps it pointing one way. Drag the distance and pick a rotation."
    fallback: The arrow sits still in the top corner of the box, whatever you pick.
    height: 300
    controls:
      - { type: range, prop: --distance, label: Distance, min: 0, max: 100, value: 30, unit: "%" }
      - { type: select, prop: --rotate, label: Rotation, options: [auto, reverse, 0deg, auto 90deg], value: auto }
  - slug: use-case
    title: Delivery tracker
    kind: use-case
    description: "One `--progress` number drives the whole card. It sets the van's `offset-distance` on the road path, the length of the green road behind it and the number in the status line. `offset-anchor` puts the van's wheels on the road, not its middle. Drag the progress, and choose whether the van tilts on the hills."
    fallback: The van waits in the corner of the road. The green road and the status line still follow the progress.
    height: 380
    controls:
      - { type: range, prop: --progress, label: Progress, min: 0, max: 100, value: 62 }
      - { type: select, prop: --tilt, label: Van rotation, options: [auto, 0deg], value: auto }
  - slug: orbits
    title: Planet orbits
    kind: creative
    description: "Each planet rides its own `offset-path: circle()`, and one animation moves its `offset-distance` from `0%` to `100%`. A circle has no end, so the planet keeps going round. The moon sits inside the Earth, so its circle is drawn around the Earth. Set the orbit size and the length of an Earth year."
    fallback: The sun shines in the middle, and every planet sits in the top corner of the sky.
    height: 460
    loops: true
    controls:
      - { type: range, prop: --spread, label: Orbit size, min: 0.6, max: 1, step: 0.05, value: 1 }
      - { type: range, prop: --year, label: Earth year, min: 3, max: 20, value: 8, unit: s }
  - slug: firework
    title: Firework
    kind: creative
    description: "Twelve sparks each ride a `ray()` from the middle of the sky. The ray's angle is the spark's number times 30 degrees. `closest-side` makes `100%` the distance to the nearest edge. `offset-rotate: auto` points each spark along its ray. Set how far the sparks fly and turn every ray at once."
    fallback: All twelve sparks sit in one pile in the top corner of the sky.
    height: 440
    loops: true
    controls:
      - { type: range, prop: --burst, label: Burst size, min: 20, max: 100, value: 80, unit: "%" }
      - { type: range, prop: --twist, label: Twist, min: 0, max: 30, value: 0, unit: deg }
  - slug: ribbon
    title: Text on a curve
    kind: creative
    description: "Every letter rides the same wave. Its `offset-distance` is the start plus its number times the gap, and `offset-rotate: auto` stands it up along the curve. The text is still one sentence for screen readers. Slide the text along the wave and space out the letters."
    fallback: The words sit in a straight line above the dashed wave.
    height: 280
    controls:
      - { type: range, prop: --start, label: Start, min: 0, max: 18, step: 0.5, value: 6, unit: "%" }
      - { type: range, prop: --gap, label: Letter gap, min: 4, max: 6.5, step: 0.25, value: 6, unit: "%" }
related: [trig-functions, individual-transforms, scroll-driven-animations, shape-function, clip-path]
further:
  - { title: "MDN: Motion path guide", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path" }
  - { title: "MDN: ray()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ray" }
  - { title: "CSS Motion Path Module Level 1", url: "https://drafts.csswg.org/motion-1/" }
---

A motion path moves an element along a line you draw. Three properties do the work:

```css
.arrow {
  offset-path: path("M 20 150 C 60 10, 120 20, 236 34");
  offset-distance: 40%;
  offset-rotate: auto;
}
```

- `offset-path` is the line. It can be an SVG-style `path()`, a `ray()` from a point, a basic shape such as `circle()`, or a `url()` that points at an SVG shape.
- `offset-distance` is how far along the line the element sits. `0%` is the start and `100%` is the end. Animate it to move the element.
- `offset-rotate` is which way the element faces. `auto` follows the line. `reverse` faces back, and is the same as `auto 180deg`. An angle such as `0deg` keeps it pointing one way. `auto 90deg` follows the line, then adds a quarter turn.

### Where the path sits

`path()` coordinates are pixels, and `0 0` is the top left corner of the element's own box, where it would sit without a path. Put the element at `top: 0; left: 0` in a positioned box, and the same numbers can draw a visible SVG line under it. A path in pixels does not grow with its box. For a path that scales, use a basic shape with percentages or `ray()`.

`offset-anchor` picks the point of the element that touches the line. The default is its center. Use `50% 100%` to stand something on the line, such as a van's wheels.

### Circles and rays

`circle()` and the other basic shapes draw a closed loop. A distance past `100%` wraps round to the start, so one animation can loop forever. `ray(45deg closest-side)` is a straight line from the center at an angle. `0deg` points up, and `closest-side` makes `100%` the distance to the nearest edge.

### Browser support

`offset-path` with `path()`, `offset-distance` and `offset-rotate` have worked in every major browser since September 2022. `offset-anchor` followed in August 2023, and `ray()`, `url()` and `offset-position` in January 2024. `circle()` and the other basic shapes came last, in September 2024. A browser without motion path ignores the `offset` properties, so the element stays where its normal position puts it. Plan that position so the page still reads well.

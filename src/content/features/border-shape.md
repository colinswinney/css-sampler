---
title: border-shape
syntax:
  - { text: border-shape, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: circle, kind: function }
  - { text: "();", kind: punctuation }
summary: "Give the whole box any shape. `border-shape` takes a basic shape, such as `polygon()` or `shape()`, and the border, background, `box-shadow` and outline all follow it. Clicks and overflow follow it too. With two shapes, the border fills the space between them."
webFeature: border-shape
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-shape
supports: "(border-shape: circle())"
tags: [css, shapes, borders]
names: ["border-shape"]
audiences: [design]
demos:
  - slug: basics
    title: Everything takes the shape
    kind: basics
    description: "One `border-shape` changes the border, the gradient background, the solid pink `box-shadow` and the outline at once. The border is drawn inside the shape's edge, as wide as `border-width`. Pick a shape and change the border width. The two polygons are custom properties, and the CSS panel shows their points."
    fallback: The box is a square with a straight border, shadow and outline. The shape select does nothing, and the border width still works.
    height: 347
    controls:
      - { type: select, prop: --shape, label: border-shape, options: ["var(--diamond)", "var(--triangle)", "circle()", "ellipse(50% 35%)", "inset(0 round 3rem 0)"], value: "var(--diamond)" }
      - { type: range, prop: --width, label: Border width, min: 0, max: 24, value: 10, unit: px }
  - slug: use-case
    title: Arrow breadcrumbs
    kind: use-case
    description: "Each link is an arrow, with a notch for the arrow before it. The border, the hover background and the focus outline follow the arrow. Clicks follow it too, so the arrows can overlap and each click still lands on the link under the pointer. Press Tab to see the focus outline, and change the arrow depth."
    fallback: The links are rectangles in a row, with a › between them. The arrow depth does nothing.
    height: 92
    controls:
      - { type: range, prop: --tip, label: Arrow depth, min: 0.25, max: 1.75, step: 0.25, value: 1, unit: rem }
      - { type: range, prop: --width, label: Border width, min: 1, max: 4, value: 2, unit: px }
  - slug: seal
    title: Prize seal
    kind: creative
    description: "`border-shape` takes two shapes here: a 20-point star outside and a circle inside. The border color fills the space between them, and the background fills the circle. Make the circle smaller for a wider band, or pick another color."
    fallback: "The seal is a circle from `border-radius`, with a thick colored border. The circle size does nothing."
    height: 288
    controls:
      - { type: range, prop: --inner, label: Inner circle, min: 34, max: 46, value: 36, unit: "%" }
      - { type: color, prop: --seal, label: Seal color, value: "#b8770b" }
  - slug: contours
    title: Contour map
    kind: creative
    description: "Ten `box-shadow`s with a spread and no blur make five bands and five contour lines. Each shadow grows out from the shape's edge, so every line takes the shape. Pick a shape for the peak, and change the space between the lines."
    fallback: The peak and its contour lines are squares.
    height: 384
    controls:
      - { type: select, prop: --shape, label: border-shape, options: ["ellipse(50% 38%)", "circle()", "inset(0 round 50% 0)", "inset(10% round 40% 10%)"], value: "ellipse(50% 38%)" }
      - { type: range, prop: --step, label: Line spacing, min: 6, max: 18, value: 12, unit: px }
  - slug: ticket
    title: Ticket with notches
    kind: creative
    description: "A `shape()` with two arcs cuts a round notch into each side. The border runs around the notches, and the red shadow follows them. `overflow: clip` cuts the striped stub along the same edge. Before `border-shape`, a `mask` or `clip-path` made the notches, and it cut off the border and the shadow."
    fallback: The ticket is a rounded rectangle with no notches. The notch size does nothing.
    height: 173
    controls:
      - { type: range, prop: --notch, label: Notch size, min: 0.5, max: 2, step: 0.25, value: 1.25, unit: rem }
      - { type: range, prop: --width, label: Border width, min: 1, max: 8, value: 3, unit: px }
related: [corner-shape, shape-function, clip-path, border-radius, box-shadow, outline]
further:
  - { title: "CSS Borders and Box Decorations Level 4: border-shape", url: "https://drafts.csswg.org/css-borders-4/#border-shape" }
  - { title: "MDN: border-shape", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-shape" }
---

`border-shape` sets the shape of the border box. It takes a basic shape, the same values as `clip-path`: `circle()`, `ellipse()`, `inset()`, `polygon()`, `rect()`, `xywh()` and `shape()`.

```css
.badge {
  border: 4px solid;
  border-shape: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
}
```

### What follows the shape

The border is drawn inside the shape's edge, as wide as `border-width`. The background fills the shape. `box-shadow` and `outline` follow its edge, with spread and `outline-offset` too, and so does an inset shadow.

The shape also changes how the box works:

- Clicks and hover only count inside the shape.
- `overflow: hidden` and `overflow: clip` cut the content along the shape.

Content is not clipped by default. Text that runs past the edge stays visible, so keep enough padding to hold it inside.

### Two shapes

With one shape, `border-width` sets how thick the border is. With two shapes, the border fills the space between the first shape and the second one, and the border width doesn't count.

```css
.ring {
  border: 1px solid gold;
  border-shape: circle(50%) circle(35%);
}
```

Each shape can take a box after it, such as `circle() padding-box`. The box sets what the percentages are measured against. The default is the border box.

### Things Chrome 159 doesn't do yet

These are from tests in Chrome for Testing 159, and the spec may still change:

- The border is always solid, in one color and one width. `dashed` draws a solid line. Only the top color and width count.
- `border-image` is not drawn.
- A `dashed` outline stays a rectangle. A `solid` or `auto` outline follows the shape.
- `border-radius` and `corner-shape` do nothing on a box with a border shape.
- `path()` works too, but its coordinates are pixels, so the shape doesn't stretch with the box. `shape()` can use percentages.

### Animation

`border-shape` can animate. Chrome 159 blends two shapes of the same kind, such as two circles, or two polygons with the same number of points.

### Compared with clip-path and corner-shape

`clip-path` cuts the box after it is painted. It cuts off the border, the shadow and the focus outline. `border-shape` changes the box itself, so they all follow. `corner-shape` changes only the corners, and works with `border-radius`. `border-shape` replaces the whole outline of the box.

### Plan for other browsers

Only Chrome 147 and later support `border-shape`, so far. Other browsers ignore the property and draw a normal box. Check that the design still works as a rectangle, with `border-radius` if you like. If a layout depends on the shape, such as overlapping arrows, put it inside `@supports (border-shape: none)`.

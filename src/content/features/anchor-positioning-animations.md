---
title: Anchor positioning animations
syntax:
  - { text: transition, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: inset, kind: value }
  - { text: " 0.3s", kind: value }
  - { text: ";", kind: punctuation }
webFeature: anchor-positioning-animations
summary: Let an anchored element glide after its anchor. When the anchor moves, changes size, or another element takes its anchor name, anything placed with `anchor()` or sized with `anchor-size()` gets new values. A transition on those properties turns the jump into a slide.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor
supportsScript: "(() => { const a = document.createElement('div'); const t = document.createElement('div'); a.style.cssText = 'position: fixed; visibility: hidden; anchor-name: --support-probe; left: 0; top: 0; width: 10px; height: 1px'; t.style.cssText = 'position: fixed; visibility: hidden; position-anchor: --support-probe; top: 0; width: 1px; height: 1px'; document.body.append(a, t); const run = t.animate([{ left: 'anchor(left)' }, { left: 'anchor(right)' }], 1000); run.pause(); run.currentTime = 500; const half = getComputedStyle(t).left; a.remove(); t.remove(); return half === '5px'; })()"
tags: [css, layout, animation]
names: ["anchor()", "anchor-size()"]
audiences: [motion, ux]
demos:
  - slug: basics
    title: Follow the anchor
    kind: basics
    description: "The solid box is the anchor. The controls move it and resize it, and it jumps at once. The dashed tag reads the anchor's start edge with `anchor()` and its width with `anchor-size()`. It has a transition on both, so it glides after the anchor. Move the anchor across, then change its width."
    fallback: "In Firefox 159 the tag jumps with the anchor, with no glide. Firefox places it with `anchor()` but doesn't transition the new values. Without anchor positioning, the tag is a full-width bar under the anchor, and only the anchor moves. Chrome and Edge before 125, Firefox before 147 and Safari before 26 show this."
    height: 192
    controls:
      - { type: range, prop: --x, label: Anchor across, min: 0, max: 100, step: 5, value: 20 }
      - { type: range, prop: --w, label: Anchor width, min: 6, max: 14, step: 1, value: 7, unit: rem }
  - slug: use-case
    title: Menu highlight
    kind: use-case
    description: "The current page link holds the anchor name. While the pointer is over a link, or a link has keyboard focus, that link takes the name instead. One highlight on the list follows whichever link holds it, and slides between them. Its border draws the underline. Hover or Tab across the links. Change the highlight height to go from a full block to an underline, and change the padding."
    fallback: "In Firefox 159 the highlight jumps from link to link, with no slide. Without anchor positioning, the current page has a plain underline that never moves, and both controls change nothing."
    height: 176
    controls:
      - { type: range, prop: --thickness, label: Highlight height, min: 4, max: 44, step: 4, value: 44, unit: px }
      - { type: range, prop: --pad, label: Padding, min: 0, max: 1, step: 0.25, value: 0.5, unit: rem }
  - slug: ducklings
    title: Ducklings
    kind: creative
    description: "Each spot in the pond is a radio button, and the chosen one holds the anchor name. The mother duck and three ducklings all anchor to it, and Spacing sets the open water between each duck and the next. They all transition their insets, and each duckling waits a little longer than the one in front, so they swim in a line. Pick a spot with a click or the arrow keys. Change the spacing to spread the line out."
    fallback: "In Firefox 159 all four ducks jump to the new spot at once. Without anchor positioning, the ducks sit in the bottom corner of the pond, and the chosen spot still turns yellow and gets a double border."
    height: 320
    controls:
      - { type: range, prop: --gap, label: Spacing, min: 0, max: 0.75, step: 0.25, value: 0.25, unit: rem }
  - slug: spotlight
    title: Spotlight
    kind: creative
    description: "The beam is centered on the chosen performer with `anchor(center)`, and its width is `anchor-size(width)` times Beam spread. The performers have different widths, so the beam slides and resizes at the same time. Light up each one in turn. Change the spread and the color of the light."
    fallback: "In Firefox 159 the beam jumps to each performer and takes its new width at once. Without anchor positioning there is no beam, and the chosen performer turns white and is underlined."
    height: 300
    controls:
      - { type: range, prop: --spread, label: Beam spread, min: 1, max: 2.5, step: 0.1, value: 1.6 }
      - { type: color, prop: --light, label: Light, value: "#fff1a8" }
  - slug: elevator
    title: Elevator
    kind: creative
    description: "Each floor is a radio button, and the chosen floor holds the anchor name. The car takes the floor's top edge with `anchor(top)` and its height with `anchor-size(height)`, and transitions both. The lobby is taller, so the car also grows or shrinks on its way there. Change the lobby height, then call the car to another floor."
    fallback: "In Firefox 159 the car jumps to each floor. Without anchor positioning there is no car, and the chosen floor is underlined."
    height: 346
    controls:
      - { type: range, prop: --lobby, label: Lobby height, min: 2.75, max: 6, step: 0.25, value: 4.5, unit: rem }
related: [anchor-positioning, container-anchor-position-queries, transitions, starting-style, popover, view-transitions]
further:
  - { title: "CSS Anchor Positioning Module Level 1", url: "https://drafts.csswg.org/css-anchor-position-1/" }
  - { title: "MDN: anchor-size()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor-size" }
---

`anchor()` returns an edge of the anchor, and `anchor-size()` returns its width or height. The browser works them out again whenever the anchor changes. Give the anchored element a transition on the properties that use them, and it glides to the new values:

```css
.tag {
  position: absolute;
  position-anchor: --box;
  inset-inline-start: anchor(start);
  inline-size: anchor-size(width);
  transition: inset-inline-start 0.4s, inline-size 0.4s;
}
```

The anchor itself can jump. Only the anchored element needs the transition.

### Three ways the values change

- **The anchor moves.** A layout change, a new size or a scroll moves the anchor, and `anchor()` follows.
- **The anchor resizes.** `anchor-size()` follows, so a highlight can grow from a short word to a long one.
- **The name moves.** Give `anchor-name` to whichever element is chosen, checked, hovered or focused. The anchored element switches to the new anchor and transitions there. Most of the demos here work this way, with radio buttons and `:checked`.

```css
input:checked + label {
  anchor-name: --picked;
}

.highlight {
  position-anchor: --picked;
  inset: anchor(top) anchor(right) anchor(bottom) anchor(left);
  transition: inset 0.3s;
}
```

### Use insets, not position-area

`position-area` picks a cell of the grid around the anchor. A change of cell does not transition. To animate, place the element with `anchor()` in the inset properties, and size it with `anchor-size()`.

### Keep the real state in the HTML

A sliding highlight is only a picture. Use real controls and states underneath it: radio buttons, `aria-current="page"` on the current link, or `aria-selected` on a tab. Keep a visible focus ring on the focused control too, because the highlight may still be on its way.

### Plan for other browsers

Chrome and Edge 125 and Safari 26 transition `anchor()` and `anchor-size()` values. This page checks Chrome 159 and Playwright's WebKit 27.2 build. Firefox has supported anchor positioning since 147. In Firefox 159, the new values apply at once, so the element jumps. That fallback needs no code. The layout is right, with no slide.

A browser without anchor positioning drops the anchored declarations. Put them inside `@supports`, and give the element a plain style outside it, such as an underline on the current link:

```css
nav a[aria-current="page"] {
  box-shadow: inset 0 -4px blue;
}

@supports (inset-inline-start: anchor(--hot start)) {
  nav a[aria-current="page"] {
    box-shadow: none;
  }
}
```

There is no `@supports` test for the transition. The support check on this page animates a hidden element from `anchor(left)` to `anchor(right)`, pauses it halfway and reads the value. A browser that can animate `anchor()` returns the middle. Firefox 159 returns the end.

### Respect reduced motion

Put the transitions inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion, the anchored element jumps to its new place, which is the same layout.

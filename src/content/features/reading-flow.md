---
title: reading-flow
syntax:
  - { text: reading-flow, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: grid-rows, kind: value }
webFeature: reading-flow
summary: "Make the Tab key follow the layout you see. Grid and flex layouts can place items in a different order from the HTML. `reading-flow` tells the browser to visit them in the visual order instead, for the keyboard and for screen readers. `reading-order` moves one item earlier or later."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-flow
supports: "(reading-flow: grid-rows)"
tags: [css, layout, accessibility]
names: ["reading-flow", "reading-order"]
audiences: [ux]
demos:
  - slug: basics
    title: The chef's pick
    kind: basics
    description: "The chef's pick comes last in the HTML, but the grid puts it in the first row. With `reading-flow: normal`, Tab follows the HTML, so the chef's pick is the last stop. With `grid-rows`, Tab follows the rows as you see them. The number on each card is its Tab stop. Move the chef's pick to another column, then click a card and press Tab."
    fallback: Tab follows the HTML, so the chef's pick is always the last stop. The numbers show that order, whatever you pick.
    height: 330
    controls:
      - { type: select, prop: --flow, label: reading-flow, options: [normal, grid-rows], value: grid-rows }
      - { type: range, prop: --spot, label: "Chef's pick column", min: 1, max: 3, value: 1 }
  - slug: use-case
    title: Buttons in reverse
    kind: use-case
    description: "Many dialogs put the main button first in the HTML. Then `flex-direction: row-reverse` moves it to the right. With `reading-flow: normal`, Tab still starts at Publish, on the far right. `flex-visual` makes Tab go left to right, the way people read. `flex-flow` follows the flex direction instead, so with `row-reverse` it goes right to left. Switch the direction to compare."
    fallback: "Tab follows the HTML: Publish, Save, then Cancel. With `row-reverse`, that runs right to left. The numbers show that order."
    height: 260
    controls:
      - { type: select, prop: --flow, label: reading-flow, options: [normal, flex-visual, flex-flow], value: flex-visual }
      - { type: select, prop: --direction, label: flex-direction, options: [row-reverse, row], value: row-reverse }
  - slug: snail
    title: Snail shell
    kind: creative
    description: "The HTML lists the 16 chambers as a spiral, from the outside in. The grid places each one by its row and column. Each chamber's number and color show its Tab stop. With `normal`, the trail winds in like a snail shell. `grid-rows` sweeps it across each row, and `grid-columns` runs it down each column. Change the hue, then press Tab inside the shell."
    fallback: The trail always winds in as a spiral, and Tab follows it, because the browser keeps the HTML order.
    height: 360
    controls:
      - { type: select, prop: --flow, label: reading-flow, options: [normal, grid-rows, grid-columns], value: normal }
      - { type: range, prop: --hue, label: Hue, min: 0, max: 360, value: 30 }
  - slug: seats
    title: Odd and even seats
    kind: creative
    description: "Many theaters put odd seats on one side of the aisle and even seats on the other. Both count out from the center. The HTML lists each row by seat number, so with `normal`, Tab zigzags across the aisle. `grid-rows` takes each row from left to right. `grid-columns` takes each column from the front to the back. Pick your seats with Tab and Space."
    fallback: Tab zigzags across the aisle in seat-number order. The numbers show that order.
    height: 330
    controls:
      - { type: select, prop: --flow, label: reading-flow, options: [normal, grid-rows, grid-columns], value: grid-rows }
  - slug: golden-ticket
    title: Golden ticket
    kind: creative
    description: "One person in the queue has a golden ticket, so they board first. They keep their place in line, but `reading-order: -1` moves them to the front of the Tab order. `reading-order` only works inside a reading flow container. With `reading-flow: source-order`, Tab follows the HTML, except for that `reading-order`. With `normal`, `reading-order` does nothing. Pass the ticket along the line."
    fallback: Tab follows the queue from left to right. The ticket holder gets no head start, and the numbers show that order.
    height: 300
    controls:
      - { type: select, prop: --flow, label: reading-flow, options: [normal, source-order], value: source-order }
      - { type: range, prop: --ticket, label: Ticket holder, min: 1, max: 5, value: 4 }
related: [grid, flexbox, focusgroup, tabindex, display-contents, grid-lanes, container-style-queries]
further:
  - { title: "Chrome for Developers: Use CSS reading-flow for logical sequential focus navigation", url: "https://developer.chrome.com/blog/reading-flow" }
  - { title: "MDN: reading-order", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-order" }
  - { title: "CSS Display Level 4: reading order", url: "https://drafts.csswg.org/css-display-4/#reading-flow" }
  - { title: "WCAG 2.2: Understanding Focus Order", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" }
  - { title: "ARIA Authoring Practices: Keyboard navigation between components", url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/" }
---

Grid and flex layouts can show items in a different order from the HTML. The `order` property, `flex-direction: row-reverse`, grid placement and `grid-auto-flow: dense` all do this. Keyboard users then see focus jump around, because Tab still follows the HTML.

`reading-flow` goes on the grid or flex container. It tells the browser which order to use for its children:

```css
.menu {
  display: grid;
  reading-flow: grid-rows;
}
```

### The values

- `normal` keeps the HTML order. This is the default.
- `grid-rows` follows the grid row by row, and `grid-columns` follows it column by column.
- `grid-order` follows the HTML, but takes the `order` property into account.
- `flex-visual` follows a flex layout the way people read it, left to right in English, whatever the flex direction.
- `flex-flow` follows the flex direction, so `row-reverse` goes right to left.
- `source-order` keeps the HTML order, but lets `reading-order` change it.

Each value only works on its own kind of layout. `grid-rows` on a flex container does nothing.

### Move one item with reading-order

`reading-order` goes on a child of a reading flow container. It takes a whole number, and 0 is the default. The browser visits lower numbers first. Items with the same number keep their HTML order:

```css
.queue {
  display: flex;
  reading-flow: source-order;
}

.holder {
  reading-order: -1;
}
```

`reading-order` does nothing while the container has `reading-flow: normal`.

### What changes, and what doesn't

The new order applies to the Tab key and to screen readers. In Chrome, the accessibility tree lists the items in the new order too. In Chrome 159, a live change to `reading-flow` moves the Tab order at once. The accessibility tree keeps the old order until the page reloads, so try the demo controls with the keyboard. The order of the HTML stays the same, so a script that walks the DOM still sees the old order. Only the container's own children move. Focusable elements inside one child stay together, in their HTML order.

### Fix the HTML first

The best fix is still to write the HTML in the order people read it. The WCAG technique C27 asks you to make the DOM order match the visual order. Use `reading-flow` when the layout has to change the order, such as at a breakpoint, or when you can't change the HTML. Don't use `tabindex` values above 0 to fix the order.

### Plan for other browsers

Only Chrome and Edge support `reading-flow` so far. Other browsers ignore the property, so Tab follows the HTML. Each demo stays usable there. The numbers in each demo sit behind an `@supports` check, so they show the HTML order where the browser keeps it.

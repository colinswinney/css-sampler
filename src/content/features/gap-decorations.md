---
title: Gap decorations
syntax:
  - { text: row-rule, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: 2px solid, kind: value }
  - { text: ";", kind: punctuation }
webFeature: gap-decorations
summary: "Draw lines in the gaps of a grid or flex layout. `column-rule` used to work only in multi-column layout. Now it also draws lines between grid columns and between flex items, and `row-rule` draws lines between rows. The lines take no space, and they follow the layout as it wraps. You no longer need borders on the items or extra elements."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule
supports: "(row-rule: 1px solid)"
tags: [css, layout]
names: ["row-rule", "column-rule"]
audiences: [design]
demos:
  - slug: basics
    title: Lines between the tiles
    kind: basics
    description: "`column-rule` draws a line in each column gap, and `row-rule` draws one in each row gap. They take the same width, style and color values as a border. Tile 1 spans two columns. With `rule-break: normal`, a line stops where a spanning item blocks it, and it runs straight through every crossing. With `intersection`, every line also stops at each crossing, so each one is as long as one cell. Try the styles and widths."
    fallback: "The tiles sit in the same grid with plain gaps and no lines. The controls do nothing, with every value."
    height: 248
    controls:
      - { type: select, prop: --style, label: Rule style, options: [solid, dashed, dotted, double], value: solid }
      - { type: range, prop: --width, label: Rule width, min: 1, max: 10, value: 4, unit: px }
      - { type: select, prop: --break, label: rule-break, options: [normal, intersection], value: normal }
  - slug: use-case
    title: Footer links with dividers
    kind: use-case
    description: "A divider between links is usually a border or a `::before` on every link but the first. When the links wrap, a divider then hangs at the start or the end of a line. In a flex container, `column-rule` draws a line only between two items on the same line, so no line starts or ends with a divider. `rule-inset` makes each line shorter at both ends. Make the footer narrower, and the dividers move with the links."
    fallback: "The links wrap the same way, with space between them and no dividers. The inset control does nothing, and the width control still works."
    height: 198
    controls:
      - { type: range, prop: --width, label: Footer width, min: 14, max: 36, step: 1, value: 30, unit: rem }
      - { type: range, prop: --inset, label: rule-inset, min: 0, max: 1, step: 0.125, value: 0.625, unit: rem }
  - slug: tic-tac-toe
    title: Tic-tac-toe
    kind: creative
    description: "The board has no borders and no extra elements. `rule` sets the rules for rows and columns at once, so four lines make the grid. With `rule-break: intersection`, each line breaks where it crosses another, and a positive `rule-inset` leaves a gap at each crossing. With `normal`, the lines run straight through, and the inset moves only their outer ends. A negative inset pushes those ends past the board, as on a board drawn by hand. Rules draw only in gaps, never at the edge of the container. So the grid has an empty track of size 0 on each side, which puts a gap at every edge. With `rule-visibility-items: between`, the edge lines stay hidden, because no item sits on their far side. Pick `all` to outline every square. If the lines look broken after you change a control, reload the page. Chrome 159 doesn't always repaint gap rules fully."
    fallback: "The X and O marks sit in a 3 by 3 grid with no lines. The controls do nothing, with every value."
    height: 392
    controls:
      - { type: range, prop: --inset, label: rule-inset, min: -1.25, max: 1.25, step: 0.25, value: 0.5, unit: rem }
      - { type: select, prop: --break, label: rule-break, options: [intersection, normal], value: intersection }
      - { type: select, prop: --visibility, label: rule-visibility-items, options: [between, all], value: between }
  - slug: chocolate
    title: Chocolate bar
    kind: creative
    description: "The grooves between the squares are rules. Gap rules take the border styles, so `groove` and `ridge` give them depth, and `double` draws two thin lines. Change the number of columns. The 12 squares find new rows, and the grooves follow."
    fallback: "The squares sit on the bar with plain gaps between them. The style select does nothing, and the columns control still works."
    height: 268
    controls:
      - { type: select, prop: --style, label: Rule style, options: [groove, ridge, double, solid], value: groove }
      - { type: range, prop: --columns, label: Columns, min: 2, max: 6, value: 4 }
  - slug: calendar
    title: Wall calendar
    kind: creative
    description: "December 2026 starts on a Tuesday, so the first week has an empty cell, and the last week has three. `rule-visibility-items` decides whether a line runs next to an empty cell. `all` draws every line. `around` drops the lines that have no day on either side. `between` keeps only the lines between two days. Change the line style too."
    fallback: "The days sit in the same grid with plain gaps and no lines. The controls do nothing, with every value."
    height: 409
    controls:
      - { type: select, prop: --visibility, label: rule-visibility-items, options: [between, around, all], value: between }
      - { type: select, prop: --style, label: Rule style, options: [solid, dotted, dashed], value: solid }
related: [grid, flexbox, multi-column, flexbox-gap, grid-lanes]
further:
  - { title: "CSS Gap Decorations Module Level 1", url: "https://drafts.csswg.org/css-gaps-1/" }
  - { title: "MDN: row-rule", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-rule" }
  - { title: "Chrome for Developers: A new way to style gaps in CSS", url: "https://developer.chrome.com/blog/gap-decorations" }
---

Gap decorations are lines that the browser draws in the gaps between items. Before them, a line between grid cells needed a border on each item, a background trick, or extra elements. Each of those broke when the layout wrapped.

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  column-rule: 2px solid;
  row-rule: 2px solid;
}
```

### Rules take no space

A rule sits in the middle of a gap and takes no space of its own. In Chrome 159, the items paint on top of a rule, so a rule wider than its gap hides partly under them. Set the `gap` first, then pick a rule width that fits inside it.

### The properties

- `column-rule` and `row-rule` set the width, style and color, like `border`. `rule` sets both at once.
- `rule-break` decides where a line stops. `normal` stops at a spanning item. `intersection` stops at every crossing. `none` never breaks.
- `rule-inset` makes each line shorter at both ends. A negative value makes it longer.
- `rule-visibility-items` decides whether a line runs next to an empty cell: `all`, `around` or `between`.
- `rule-overlap` decides which rule paints on top where a row rule and a column rule cross. The default is `row-over-column`.

Each of these, except `rule-overlap`, also comes as a `column-` and a `row-` longhand, such as `row-rule-break`.

Rules take the border styles. In Chrome 159, a gap rule with `inset` looks the same as `ridge`, and one with `outset` looks the same as `groove`.

### Lists of rules

Each rule property takes a list, separated by commas. The browser uses the values in turn, gap by gap, and starts the list again when it runs out. `repeat()` repeats a group of values:

```css
.table {
  column-rule: 2px solid black, 1px dashed gray;
  row-rule-color: repeat(auto, teal, orange);
}
```

### Flex layout

In a flex container, `column-rule` draws a line between two items on the same line, and `row-rule` draws one between the lines. A line never starts or ends with a rule. The footer demo uses this for dividers between links.

### Plan for other browsers

Chrome and Edge 149 support gap decorations. Firefox and Safari don't yet. Firefox 159 and Safari 27.2 accept `column-rule` on a grid or flex container but draw nothing. They ignore `row-rule` and the other new properties. The gaps stay, so the layout still reads well. If the lines carry meaning, as in a table, give the items a border inside `@supports not (row-rule: 1px solid)`.

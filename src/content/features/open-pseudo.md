---
title: ":open"
syntax:
  - { text: select, kind: tag }
  - { text: ":open", kind: value }
webFeature: open-pseudo
summary: "Style any element that is open. The `:open` pseudo-class matches a `<details>` element that shows its content, a `<dialog>` on screen, and a `<select>` or `<input>` while its picker is showing. A `<select>` has no attribute for that last state, so `:open` is the only way for CSS to see it."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:open
supports: "selector(:open)"
tags: [css, selectors, forms]
names: [":open"]
audiences: [ux]
demos:
  - slug: basics
    title: Open or closed
    kind: basics
    description: "One `:open` rule gives the border to all three elements. The `<details>` element starts open. Open the `<select>`, then book the table to open the `<dialog>`. Each one gets the border while it is open, and its badge says so. Change the border width and style."
    fallback: "Before Firefox 136, Chrome 133 and Safari 26.5, the whole `:open` rule is dropped. The `<details>` element and the `<select>` still open and close, but never get the open border, and every badge says closed. The Book the table button uses invoker commands, which arrived in Chrome 135, Firefox 144 and Safari 26.2. Before those versions the button does nothing, so the `<dialog>` never opens. This gap includes Chrome 133 to 134 and Firefox 136 to 143, which already support `:open`. Firefox has no `appearance: base-select`, so the `<select>` there is the usual system menu."
    height: 284
    controls:
      - { type: range, prop: --ring, label: Border width, min: 2, max: 10, step: 1, value: 4, unit: px }
      - { type: select, prop: --style, label: Border style, options: [solid, dashed, dotted, double], value: solid }
  - slug: use-case
    title: Filter bar
    kind: use-case
    description: "An open filter fills in, and its arrow turns. For the `<details>` element, `details:open > summary` does it. For the selects, `select:open` does it, and `select:open::picker-icon` turns the arrow. A `<select>` has no attribute that says its picker is showing, so a `[open]` selector can't do this. While any filter is open, `.bar:has(:open)` lifts the whole bar. More filters starts open. Change the arrow turn and the lift, then open a `<select>`."
    fallback: "The filters work, but nothing fills in, the arrows never turn and the bar never lifts. Firefox has no `appearance: base-select`, so its selects show the usual system menu and arrow. Safari 27.2 fills in an open `<select>` but doesn't turn its arrow. It works out the new angle for `::picker-icon`, but doesn't redraw the arrow."
    height: 302
    controls:
      - { type: range, prop: --turn, label: Arrow turn, min: 0, max: 180, step: 15, value: 180, unit: deg }
      - { type: range, prop: --lift, label: Lift, min: 0, max: 24, step: 2, value: 12, unit: px }
  - slug: treasure-chest
    title: Treasure chest
    kind: creative
    description: "The whole chest is the `<summary>` of a `<details>` element. While the `<details>` element is open, `.chest:open .lid` tips the lid back on its hinge, and a glow rises from inside. The treasure list is the content that opens. Change how far the lid opens and the color of the glow, then press the chest to close it."
    fallback: The chest opens and closes the treasure list, but the lid stays shut and nothing glows.
    height: 388
    controls:
      - { type: range, prop: --lid, label: Lid angle, min: 10, max: 120, step: 5, value: 70, unit: deg }
      - { type: color, prop: --glow, label: Glow, value: "#ffd23f" }
  - slug: advent
    title: Advent calendar
    kind: creative
    description: "Each window is a `<details>` element, and its `<summary>` covers the whole window. While the `<details>` element is open, `.door:open .face` swings the door inside the `<summary>` open on its left hinge, and the treat behind it shows. The `<summary>` stays full size, so an open door is as easy to close as a shut one. Doors 1 to 5 start open. Open the rest with a click, or with Tab and Enter. Change how far the doors swing and their color."
    fallback: "Before Firefox 136, Chrome 133 and Safari 26.5, an open door doesn't swing. It shrinks to a narrow strip at its hinge, so the treat behind it shows. A shut door still covers its treat."
    height: 297
    controls:
      - { type: range, prop: --swing, label: Door swing, min: 15, max: 85, step: 5, value: 80, unit: deg }
      - { type: color, prop: --door, label: Door color, value: "#9e1f19" }
  - slug: curtain-call
    title: Curtain call
    kind: creative
    description: "The play is a `<details>` element, and its `<summary>` is the Curtains button. The curtains are not part of it. `.stage:has(.show:open)` reaches them, so they part while the `<details>` element is open. Change how far the curtains pull back and their color, then press Curtains."
    fallback: "Before Firefox 136, Chrome 133 and Safari 26.5, the curtains are left out, so the play shows on a bare stage. The button still shows and hides the play text."
    height: 288
    controls:
      - { type: range, prop: --part, label: Curtains pull back, min: 25, max: 50, step: 1, value: 46, unit: "%" }
      - { type: color, prop: --curtain, label: Curtain color, value: "#8c1d2f" }
related: [details, dialog, customizable-select, details-content, has, popover, invoker-commands]
further:
  - { title: "Selectors Level 4: :open", url: "https://drafts.csswg.org/selectors-4/#open-state" }
  - { title: "MDN: ::picker-icon", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker-icon" }
---

`:open` matches an element while it is open. It works on the elements that have an open and a closed state:

- `<details>`, while it shows its content.
- `<dialog>`, while it is on screen, modal or not.
- `<select>`, while its list of options is showing.
- `<input>` types with a picker, such as `color` and `date`, while the picker is showing.

```css
details:open > summary {
  font-weight: 700;
}

select:open {
  border-color: blue;
}
```

### Why not [open]?

`details` and `dialog` have an `open` attribute, so `details[open]` already works for them. A select has no such attribute. Its picker opens and closes without any change in the HTML, so before `:open`, CSS had no way to see it. That is the main reason to use `:open`. It also gives every element one selector, so a rule such as `.toolbar:has(:open)` covers details, dialogs and selects together.

A popover is not covered. For a popover, use `:popover-open`.

### Style the arrow of a select

With `appearance: base-select`, the arrow of a select is the `::picker-icon` pseudo-element. Turn it while the picker is open:

```css
select::picker-icon {
  transition: rotate 0.2s;
}

select:open::picker-icon {
  rotate: 180deg;
}
```

The filter bar demo uses this. In Safari 27.2 the arrow doesn't turn. Safari works out the new angle, but it doesn't redraw the arrow when the picker opens. A color change does show, so an open select can still look different.

`appearance: base-select` is the customizable select, a separate feature. Chrome and Edge 135 and Safari 27 support it, and Firefox doesn't yet.

### Keyboard and screen readers

`:open` only changes styles. A details element still works as a disclosure: its summary is a button that Enter and Space press, and screen readers hear whether it is expanded. A select still works with the arrow keys. So keep the real state in the HTML, and use `:open` for the look. Don't hide content with `:open` that the closed state would hide anyway.

### Plan for other browsers

Firefox 136, Chrome and Edge 133, and Safari 26.5 support `:open`. An older browser drops every rule whose selector has `:open` in it, even a selector list that also has a valid part. The elements still open and close. Only the open styles are missing.

For `details` and `dialog`, `[open]` works in every browser. To support older browsers, write the rule with `[open]` too, but in its own rule, so the old browser keeps it:

```css
details[open] > summary {
  font-weight: 700;
}
```

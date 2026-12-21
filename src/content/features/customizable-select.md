---
title: Customizable select
syntax:
  - { text: appearance, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: base-select, kind: value }
  - { text: ";", kind: punctuation }
webFeature: customizable-select
summary: Style every part of a native select, from the button to the picker, the options and the checkmark. Options can hold icons and rich text, and the browser still handles the keyboard and form behavior.
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select
supports: "(appearance: base-select)"
tags: [css, html, forms, selectors]
names: ["appearance: base-select", "::picker(select)", "::checkmark", "<selectedcontent>"]
audiences: [ux, design]
demos:
  - slug: basics
    title: A branded select
    kind: basics
    description: "`appearance: base-select` on the select and on `::picker(select)` turns on the new styling. Then `::picker-icon`, `option:checked` and `::checkmark` style the arrow, the chosen option and its tick. Set the brand color and the corner radius."
    fallback: The browser shows its normal select, with a brand-colored focus ring and no other styling.
    height: 400
    controls:
      - { type: color, prop: --brand, label: Brand color, value: "#c2410c" }
      - { type: range, prop: --radius, label: Corner radius, min: 0, max: 24, value: 12, unit: px }
  - slug: use-case
    title: Shipping options
    kind: use-case
    description: "Each option holds an icon, a name, a short description and a price. The `selectedcontent` element copies the chosen option into the button, and CSS hides the description there. The picker is anchored to the select, so `position-area` sets how it lines up."
    fallback: The browser shows a normal select. Each option reads as one line of text, such as "Express, 2 working days, tracked, $9".
    height: 440
    controls:
      - { type: select, prop: --align, label: Picker alignment, options: [span-inline-end, span-all, span-inline-start], value: span-inline-end }
  - slug: swatches
    title: Paint swatches
    kind: creative
    description: "The open picker is a grid of paint chips, and the wall shows the chosen color with `:has()`. The grid only applies to `select:open::picker(select)`. Up and Down arrows still move through the options in order. Set the number of columns."
    fallback: The browser shows a normal select with the paint names, and the wall still changes color.
    height: 560
    controls:
      - { type: range, prop: --columns, label: Columns, min: 2, max: 5, value: 4 }
  - slug: spell-book
    title: Spell book
    kind: creative
    description: "The picker unrolls with `@starting-style` and transitions on `display` and `overlay`. Each spell fades in a little after the one above it, timed by `sibling-index()`. Set the length of the animation."
    fallback: The browser shows a normal select with the spell names. With reduced motion turned on, the picker opens with no animation.
    height: 480
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0, max: 900, step: 50, value: 400, unit: ms }
  - slug: font-picker
    title: Font picker
    kind: creative
    description: "Each option is set in the typeface it names, so the list previews itself. The button and the sample text follow the chosen option through `:has()`. Set the size of the options."
    fallback: The browser shows a normal select with the typeface names in the default font. The sample text still changes face.
    height: 520
    controls:
      - { type: range, prop: --size, label: Option size, min: 1, max: 2, step: 0.1, value: 1.3, unit: rem }
related: [select, anchor-positioning, popover, appearance]
further:
  - { title: "Open UI: customizable select explainer", url: "https://open-ui.org/components/customizableselect/" }
  - { title: "MDN: ::picker()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::picker" }
---

A `select` with `appearance: base-select` drops the operating system's look. Every part becomes something you can style with CSS. Turn it on for both the select and its picker:

```css
select,
::picker(select) {
  appearance: base-select;
}
```

### The parts

- `::picker(select)` is the drop-down list. It is a popover in the top layer, anchored to the select.
- `::picker-icon` is the arrow in the button.
- `option::checkmark` is the tick next to the chosen option.
- `select:open` matches while the picker is open.

### Rich content in options

Options can now hold images, icons and other markup, but no interactive elements such as links or buttons. Put a `button` that contains a `selectedcontent` element first in the select, and the browser copies the chosen option into the button. Style the copy with `selectedcontent` selectors to hide anything you only want in the list.

### Plan for other browsers

Older browsers drop the extra markup and show each option's text. Make that text read well on its own. Hidden separators such as `<span class="vh">, </span>` help, because they show up only in the plain text. Put the styling inside `@supports (appearance: base-select)`.

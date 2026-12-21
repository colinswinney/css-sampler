---
title: "flex-wrap: balance"
syntax:
  - { text: flex-wrap, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: balance, kind: value }
  - { text: ";", kind: punctuation }
webFeature: flexbox-flex-wrap-balance
summary: "Wrap flex items onto lines of about the same length. With `wrap`, the browser fills each line as full as it can, so the last line often holds a single item. `balance` keeps the same number of lines but spreads the items across them, like `text-wrap: balance` does for the words of a heading."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap
supports: "(flex-wrap: balance)"
tags: [css, layout]
names: ["flex-wrap: balance"]
audiences: [design]
demos:
  - slug: basics
    title: Wrap or balance
    kind: basics
    description: "The ten tiles are all the same width. With `wrap`, the browser fills each line before it starts the next, so the last line holds fewer tiles than the others. With `balance`, the browser uses the same number of lines and moves tiles down, so no line holds more than one tile more than another. Change the box width. `balance` never adds a line."
    fallback: "The tiles wrap as with `wrap`, so the last line is often shorter than the others. The `flex-wrap` select does nothing, and the width control still works."
    height: 228
    controls:
      - { type: select, prop: --wrap, label: flex-wrap, options: [balance, wrap], value: balance }
      - { type: range, prop: --width, label: Box width, min: 12, max: 36, step: 1, value: 24, unit: rem }
  - slug: use-case
    title: Filter pills
    kind: use-case
    description: "A row of filter pills often wraps with one pill alone on the last line. `balance` keeps the same number of lines and evens out their length. The pills differ in width, so one line can hold a single wide pill while the others hold two. At some widths, `wrap` already gives even lines, and the two values match. The pills are checkboxes, so Tab and Space work as usual."
    fallback: "The pills wrap as with `wrap`, so the last line can hold one pill on its own. The `flex-wrap` select does nothing, and the width control still works."
    height: 266
    controls:
      - { type: select, prop: --wrap, label: flex-wrap, options: [balance, wrap], value: balance }
      - { type: range, prop: --width, label: Group width, min: 16, max: 40, step: 1, value: 30, unit: rem }
  - slug: class-photo
    title: Class photo
    kind: creative
    description: "With `wrap-reverse`, the first line sits at the bottom, so the front row comes first in the HTML. Plain `wrap-reverse` fills each row from the front, so the back row is short. `wrap-reverse balance` gives the rows about the same number of pupils. Make the bench longer or shorter."
    fallback: "The pupils stand in rows as with `wrap-reverse`, so the back row is often short. The `flex-wrap` select does nothing, and the bench control still works."
    height: 330
    controls:
      - { type: select, prop: --wrap, label: flex-wrap, options: [wrap-reverse balance, wrap-reverse], value: wrap-reverse balance }
      - { type: range, prop: --bench, label: Bench length, min: 14, max: 36, step: 1, value: 26, unit: rem }
  - slug: bunting
    title: Bunting
    kind: creative
    description: "Each flag carries its own piece of string, so every flex line hangs from one string. With `wrap`, the first strings are full and the last one holds a few flags. With `balance`, each string holds about the same number of flags. Change the string length."
    fallback: "The flags hang as with `wrap`, so the last string is often short. The `flex-wrap` select does nothing, and the string control still works."
    height: 174
    controls:
      - { type: select, prop: --wrap, label: flex-wrap, options: [balance, wrap], value: balance }
      - { type: range, prop: --string, label: String length, min: 10, max: 36, step: 1, value: 22, unit: rem }
  - slug: tea-menu
    title: Tea menu
    kind: creative
    description: "This list is a column flex container with a fixed height. A column fills from the top, and a new column starts when the height runs out. The height fits 7 to 11 teas. With `wrap`, the first column is full and the second holds the rest. With `balance`, each column holds 6 of the 12 teas. Change the height."
    fallback: "The teas fill the first column as with `wrap`, and the second column holds the rest. The `flex-wrap` select does nothing, and the height control still works."
    height: 344
    controls:
      - { type: select, prop: --wrap, label: flex-wrap, options: [balance, wrap], value: balance }
      - { type: range, prop: --rows, label: Column height in teas, min: 7, max: 11, step: 1, value: 8 }
related: [flexbox, text-wrap-balance, flexbox-gap, grid, multi-column]
further:
  - { title: "CSS Flexible Box Layout Module Level 2", url: "https://drafts.csswg.org/css-flexbox-2/" }
  - { title: "MDN: flex-wrap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap" }
---

`flex-wrap: balance` wraps flex items onto lines of about the same length:

```css
.tags {
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  gap: 0.5rem;
}
```

### How the browser balances

In Chrome 159, `balance` uses the same number of lines as `wrap`. It then moves items between those lines, so their lengths come as close as they can. Items keep their HTML order, so Tab and screen readers are not affected.

`balance` evens out the length of each line, not the number of items. One wide item and five narrow ones can end up as one line with the wide item and one line with the five narrow ones.

### With other values

`balance` works with `wrap-reverse`, as in `flex-wrap: wrap-reverse balance`. It also works in a column flex container with a fixed height, where each line is a column. The class photo and the tea menu demos show both.

### Plan for other browsers

Chrome and Edge 150 support `balance`. Firefox and Safari don't yet. Put `flex-wrap: wrap` before it, and other browsers keep wrapping as usual. Nothing overflows, and the last line is just shorter.

Don't set `flex-wrap: var(--wrap)` without an `@supports (flex-wrap: balance)` check. In a browser without `balance`, that declaration falls back to `nowrap`. Every item then goes onto one line, and the line can overflow its box.

---
title: caret-shape
syntax:
  - { text: caret-shape, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: bar, kind: value }
  - { text: " | ", kind: punctuation }
  - { text: block, kind: value }
  - { text: " | ", kind: punctuation }
  - { text: underscore, kind: value }
webFeature: caret-shape
summary: "Choose the shape of the text caret, the mark that shows where the next letter goes. `bar` is the thin line most fields use. `block` covers the next letter, like a terminal. `underscore` sits under it, like a typewriter. The caret only shows in a focused field, so click a field to see each shape."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-shape
supports: "(caret-shape: block)"
tags: [css, forms, typography]
names: ["caret-shape"]
audiences: [design, ux]
demos:
  - slug: basics
    title: Three caret shapes
    kind: basics
    description: "Pick a shape, then click the field. Or press Tab to move from the controls into the field, then press an arrow key, because Tab selects the text. The caret only shows while the field has focus. `bar` is a thin line between two letters. `block` covers the letter after the caret, and `underscore` sits under it. `auto` lets the browser choose, and Chrome 159 draws a bar. Both new shapes are as wide as the next letter, so they grow with the text size."
    fallback: "The caret is the browser's thin bar with every shape. Firefox 159, Safari 27.2 and Chrome and Edge before 144 show this. The text size works everywhere."
    height: 132
    controls:
      - { type: select, prop: --shape, label: caret-shape, options: [block, underscore, bar, auto], value: block }
      - { type: range, prop: --size, label: Text size, min: 1, max: 2.5, step: 0.25, value: 1.5, unit: rem }
  - slug: use-case
    title: Verification code
    kind: use-case
    description: "A code field spaces its digits out over six slot lines. With `underscore`, the caret sits under the next empty slot, so it shows where the next digit goes. Click the end of the field, or Tab into it and press End, then type. Chrome makes a `block` or `underscore` caret as wide as the next character plus its `letter-spacing`, and no property changes that width. The spacing comes after each digit, so a caret before a digit runs past the slot line into the gap. At the end of the code there is no next digit, so the caret is about one digit wide. This field keeps the spacing to `0.3em`, so the caret stays close to the width of a digit. The field is a normal `input` with `autocomplete=\"one-time-code\"`, so phones can fill in a code from a text message."
    fallback: "The caret is a thin bar in front of the next slot, with every shape. The slot lines, the spacing and the digit size work everywhere. Firefox 159, Safari 27.2 and Chrome and Edge before 144 show this."
    height: 174
    controls:
      - { type: select, prop: --shape, label: caret-shape, options: [underscore, block, bar], value: underscore }
      - { type: range, prop: --digit, label: Digit size, min: 1.5, max: 2.5, step: 0.25, value: 2, unit: rem }
  - slug: terminal
    title: Terminal prompt
    kind: creative
    description: "A command line uses a block caret, as most terminals do. Click the prompt, or Tab into it, then use the arrow keys. The block covers one letter at a time. Chrome paints the letter on top of the caret in its own color, rather than flipping the colors as a terminal does, so the caret color must keep that letter readable."
    fallback: "The prompt shows the browser's thin bar caret, with every shape. Firefox 159, Safari 27.2 and Chrome and Edge before 144 show this."
    height: 183
    controls:
      - { type: select, prop: --shape, label: caret-shape, options: [block, underscore, bar], value: block }
  - slug: crossword
    title: Crossword answer
    kind: creative
    description: "One text field, drawn as a row of five cells. Each letter plus its spacing is exactly one cell wide, and Chrome makes the block caret as wide as that, so a caret before a letter fills that letter's cell. After the last letter there is no next letter, so the block is about one letter wide. Click the field, or Tab into it, then use the arrow keys or type. With `underscore` or `bar`, a caret at the edge of a cell would sit on the dark grid line. So a style query on `--shape` keeps each letter at its cell's edge only for `block`, and centers it for the other shapes. The thin carets then land on white, in a darker blue. No property sets a caret's thickness. Change the cell size, and the letters and the caret grow with it."
    fallback: "A thin bar caret sits just before the next letter, with every shape. Each letter is centered in its cell, so the bar stays clear of the grid lines. The cells and the cell size work everywhere. Firefox 159, Safari 27.2 and Chrome and Edge before 144 show this."
    height: 156
    controls:
      - { type: select, prop: --shape, label: caret-shape, options: [block, underscore, bar], value: block }
      - { type: range, prop: --cell, label: Cell size, min: 2.75, max: 3.25, step: 0.25, value: 2.75, unit: rem }
  - slug: typewriter
    title: Typewriter page
    kind: creative
    description: "A `textarea` on a sheet of ruled paper, in a typewriter font. The underscore caret sits under the next letter, just above the ruled line, like the guide on a typewriter. Click the page, or Tab into it, then type. The caret keeps its shape on every line, and it moves to the next line when the text wraps."
    fallback: "The caret is a thin bar, with every shape. The paper, the lines and the font look the same. Firefox 159, Safari 27.2 and Chrome and Edge before 144 show this."
    height: 253
    controls:
      - { type: select, prop: --shape, label: caret-shape, options: [underscore, block, bar], value: underscore }
related: [caret-color, field-sizing, contenteditable, selection]
further:
  - { title: "Chrome 144 release notes: CSS caret-shape property", url: "https://developer.chrome.com/release-notes/144" }
  - { title: "CSS Basic User Interface Module Level 4: caret-shape", url: "https://drafts.csswg.org/css-ui-4/" }
  - { title: "MDN: caret-color", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color" }
---

The caret is the blinking mark in a text field that shows where the next letter goes. Most browsers draw it as a thin vertical bar. Code editors, terminals and some games use other shapes. `caret-shape` gives you those shapes in plain CSS:

```css
.terminal input {
  caret-shape: block;
  caret-color: #3a6ab0;
}
```

- `auto` is the default. The browser picks the shape. Chrome 159 draws a bar.
- `bar` is a thin line between two letters.
- `block` is a box that covers the next letter.
- `underscore` is a line under the next letter.

The property works on any editable text: `input`, `textarea` and elements with `contenteditable`. It is inherited, so you can set it once on a form.

### You only see it with focus

A caret only shows in the field that has focus. So the demos on this page look the same at rest, whatever shape you pick. Pick a shape, then click the field. With the keyboard, press Tab to move from the controls into the demo. Tab selects all the text in a field, and a selection hides the caret, so press an arrow key next. Changing a control moves the focus back to the control, so return to the field after each change.

### Block and underscore are as wide as a letter

`block` and `underscore` take the width of the next letter. In a monospace font, every letter is the same width, so the caret is too. With letter spacing, Chrome includes the spacing, so the crossword demo can make the block fill a whole cell. At the end of the text there is no next letter, so Chrome draws the caret about one letter wide.

### Color and contrast

`caret-color` sets the color of every shape. Chrome paints a block caret behind the letter it covers. That letter keeps its own color, so a caret in the text color hides it. Without a `caret-color`, Chrome 159 draws the block in the text color at half opacity, so the letter shows through.

That gives the block caret two contrast jobs. It must stand out from the field, by at least 3:1. The letter on top of it must stay readable. No color can give both 3:1 against the field and 7:1 behind the letter. A caret shade between the text and the field splits their contrast: the two ratios multiply to the ratio between text and field. The text and the field here are about 16.7:1 apart, and 3 × 7 is 21, so no shade meets both. The demos on this page use a mid blue that gives the caret more than 3:1 against the field and the letter more than 4.5:1. The caret also blinks, so the letter shows in its full colors half the time.

### Plan for other browsers

web-features lists Chrome and Edge 144 as the first versions with `caret-shape`. Firefox 159 and Safari 27.2 don't support it, and they keep the thin bar. The field works the same way, so you don't need a fallback. Don't use the caret shape to tell people something, such as the input mode, unless the page also says it in text.

In Chrome, `caret-animation: manual` stops the caret from blinking, so you can animate it yourself. web-features 3.49.0 doesn't list that property yet.

---
title: field-sizing
syntax:
  - { text: field-sizing, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: content, kind: value }
webFeature: field-sizing
summary: "Let a form field grow and shrink to fit what is in it. With `field-sizing` set to `content`, a text input is as wide as its text, a textarea is as tall as its lines, and a select is as wide as the option you picked. Add a minimum and a maximum size, and the field stays inside your layout."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing
supports: "(field-sizing: content)"
tags: [css, forms, sizing]
names: ["field-sizing"]
audiences: [ux]
demos:
  - slug: basics
    title: Fields that fit
    kind: basics
    description: "The dashed line is the edge of each field. With `field-sizing: content`, the select is as wide as 7 pm, and the textarea is as tall as its two lines. Type a longer name, pick the longest time, or add a line to the note. Switch to `fixed` to see the default sizes. The name field is wider than Ada, because a minimum width of 8 characters keeps a short or empty field easy to click. Raise the minimum, and the name field and then the select grow wider."
    fallback: "Every field keeps its default size, as with `fixed`. The name field is about 20 characters wide, the select is as wide as its longest option, and the textarea shows two rows and scrolls. The `field-sizing` select changes nothing. The minimum width still works."
    height: 416
    controls:
      - { type: select, prop: --sizing, label: field-sizing, options: [content, fixed], value: content }
      - { type: range, prop: --min, label: Minimum width, min: 6, max: 20, step: 1, value: 8, unit: ch }
  - slug: use-case
    title: A reply box that grows
    kind: use-case
    description: "Most comment boxes start small and make you scroll inside them. This one has a fixed width, and `field-sizing: content` gives it the height of its text. `max-block-size` stops it at a number of lines, and then it scrolls. This reply is longer than the limit, so the box stops there. Change the maximum, and the box grows or shrinks one line at a time. `min-block-size` keeps two lines for a short reply. Both limits use the `lh` unit, so they count lines. Switch to `fixed` to see the default two rows."
    fallback: "The box keeps its default height of two rows and scrolls, as with `fixed`. The Maximum lines control and the `field-sizing` select change nothing."
    height: 342
    controls:
      - { type: range, prop: --max, label: Maximum lines, min: 3, max: 10, step: 1, value: 6 }
      - { type: select, prop: --sizing, label: field-sizing, options: [content, fixed], value: content }
  - slug: fill-in
    title: Fill in the blanks
    kind: creative
    description: "Each blank in the story is an input with `field-sizing: content`, so the underline is as long as the word in it. Hedgehog gets a long line and 7 gets a short one. An empty blank is as wide as its placeholder text. Type your own words. The minimum width stops a short word from making a tiny blank. Switch to `fixed`, and every blank is the same width, whatever is in it."
    fallback: "Every blank is the default width of about 20 characters, so the story has big gaps. Long words scroll inside their blank. The `field-sizing` select does nothing."
    height: 290
    controls:
      - { type: range, prop: --min, label: Minimum width, min: 3, max: 12, step: 1, value: 3, unit: ch }
      - { type: select, prop: --sizing, label: field-sizing, options: [content, fixed], value: content }
  - slug: speech-bubbles
    title: Speech bubbles
    kind: creative
    description: "Each speech bubble is a textarea with no width and no rows. `field-sizing: content` makes it grow wider as you type, up to the maximum width. After that, the text wraps and the bubble grows taller. Jo's short reply gets a small bubble. Change the maximum width, then write a longer reply for Jo."
    fallback: "Each bubble is the default textarea size, two rows tall and about 20 characters wide, but no wider than the Maximum width. Mo's question scrolls inside the bubble, and Jo's reply sits in a mostly empty bubble."
    height: 257
    controls:
      - { type: range, prop: --max, label: Maximum width, min: 8, max: 24, step: 1, value: 16, unit: ch }
      - { type: select, prop: --sizing, label: field-sizing, options: [content, fixed], value: content }
  - slug: coffee-order
    title: Coffee order
    kind: creative
    description: "The order is a sentence made of selects. Each one has `field-sizing: content`, so it is as wide as the option you picked, and the sentence reads without gaps. Switch to `fixed`: each select is then as wide as its longest option, so to go leaves a gap. Three selects start on their longest option. Lower the maximum width, and it cuts them off. That is why a maximum should allow the longest option."
    fallback: "Each select is as wide as its longest option, so the sentence has gaps after short choices. The `field-sizing` select does nothing. The maximum width still works."
    height: 362
    controls:
      - { type: select, prop: --sizing, label: field-sizing, options: [content, fixed], value: content }
      - { type: range, prop: --max, label: Maximum width, min: 6, max: 24, step: 2, value: 24, unit: ch }
related: [textarea, placeholder, lh, min-max-width-height, calc-size, customizable-select]
further:
  - { title: "Chrome for Developers: CSS field-sizing", url: "https://developer.chrome.com/docs/css-ui/css-field-sizing" }
  - { title: "CSS Form Control Styling Level 1: field-sizing", url: "https://drafts.csswg.org/css-forms-1/#field-sizing" }
---

Form fields have a fixed size by default. A text input is about 20 characters wide, whatever you type into it. A textarea shows two rows and then scrolls. A select is as wide as its longest option. `field-sizing` changes that:

```css
input,
select,
textarea {
  field-sizing: content;
}
```

- `fixed` is the default. The field keeps its usual size.
- `content` sizes the field to what is in it. That is the text you typed, the option you picked, or the placeholder when the field is empty.

### What grows in which direction

A text input grows sideways, one character at a time. A select is as wide as the chosen option. A textarea grows in both directions: wider until it hits a limit, then taller as the text wraps.

A textarea that changes width as you type feels jumpy. A long placeholder makes it worse, because the box shrinks as soon as you type the first letter. So give a textarea a fixed width, and let only its height follow the text:

```css
textarea {
  field-sizing: content;
  inline-size: 100%;
  min-block-size: 3lh;
  max-block-size: 10lh;
}
```

The `lh` unit is one line of text, so these limits count lines. The reply box demo uses them.

### Set a minimum and a maximum

An empty input with `field-sizing: content` and no placeholder is only as wide as its padding. Give it a `min-inline-size`, so it stays easy to see and click. Give it a `max-inline-size` too, so a long value can't push past the layout. After the maximum, the text scrolls inside the field, as it does in any input.

### Things that stop it working

A `width` or `height` you set yourself beats `field-sizing`. If a reset stylesheet gives every input `width: 100%`, set `width: auto` on the fields that should fit.

Grid and flex layouts stretch their items by default. A field in a stretched grid cell fills the cell, so it never looks smaller. Set `justify-self: start` or `align-self: start` on the field, or `justify-items: start` on the grid, as the basics demo does.

### Plan for other browsers

Chrome and Edge 123, Firefox 152 and Safari 26.2 support `field-sizing`. An older browser drops the declaration, and the field keeps its default size. The form still works: text scrolls inside the field instead. Most forms need no other fallback. Keep `min-inline-size` and `max-inline-size` outside any `@supports` check, because they help the default sizes too.

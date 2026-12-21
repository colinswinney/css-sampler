---
title: hanging-punctuation
syntax:
  - { text: hanging-punctuation, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: first, kind: value }
webFeature: hanging-punctuation
summary: "Let punctuation hang outside the edge of a text box, so the letters line up. `first` moves an opening quote or bracket at the start of a paragraph into the margin. `allow-end` lets a full stop or comma at the end of a line hang past the edge instead of wrapping."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation
supports: "(hanging-punctuation: first)"
tags: [css, typography]
names: ["hanging-punctuation"]
audiences: [design]
demos:
  - slug: basics
    title: Quotes and brackets outside the edge
    kind: basics
    description: "The dashed red line is the left edge of the list. Each item starts with a different opening mark: double and single quotes, a parenthesis, a square bracket and a guillemet. With `hanging-punctuation: first`, each mark moves past the red line, so every first letter starts on it, just like the item with no punctuation. Switch to `none`, and the marks push their words in. Make the text bigger, and the step grows with it."
    fallback: "Chrome 159 and Firefox 159 don't support `hanging-punctuation`. The marks sit inside the edge, so each word after a mark starts a little to the right of the red line. The select does nothing. The text size control still works."
    height: 376
    controls:
      - { type: select, prop: --hang, label: hanging-punctuation, options: [first, none], value: first }
      - { type: range, prop: --size, label: Text size, min: 1, max: 2.5, step: 0.25, value: 1.5, unit: rem }
  - slug: use-case
    title: A pull quote that lines up
    kind: use-case
    description: "The pull quote has no indent of its own. `hanging-punctuation: first` on the article moves its opening quote mark into the margin. So the letters of the quote line up with the paragraphs above and below, as in a printed magazine. The property inherits, so one declaration covers every paragraph. Switch to `none`, and the whole quote looks pushed in by one mark. Make the quote bigger, and the step grows."
    fallback: "Chrome 159 and Firefox 159 don't support `hanging-punctuation`. The quote mark sits inside the edge, so the first line of the quote starts one mark to the right of the paragraphs. The select does nothing. The quote size control still works."
    height: 416
    controls:
      - { type: select, prop: --hang, label: hanging-punctuation, options: [first, none], value: first }
      - { type: range, prop: --quote, label: Quote size, min: 1.05, max: 2.4, step: 0.05, value: 1.6, unit: rem }
  - slug: line-ends
    title: Japanese line ends
    kind: creative
    description: "Japanese text never starts a line with a full stop or comma. When 。 or 、 doesn't fit at the end of a line, the browser carries it over with the character before it, so the line ends short. `allow-end` lets the mark hang past the dashed right edge instead, so the line stays full. At the default width, three lines end with a mark that hangs. Switch to `none` to see the short lines. Change the width to move which marks land at a line end."
    fallback: "Chrome 159 and Firefox 159 don't support `hanging-punctuation`. A full stop or comma that doesn't fit wraps with the character before it, as with `none`, so some lines end short. The select does nothing. The width control still works."
    height: 341
    controls:
      - { type: select, prop: --hang, label: hanging-punctuation, options: [allow-end, none], value: allow-end }
      - { type: range, prop: --width, label: Box width, min: 8, max: 14, step: 1, value: 11, unit: em }
  - slug: telegram
    title: Telegram
    kind: creative
    description: "A telegram set in a monospace font. Every character is `1ch` wide, so a quote mark takes as much room as a letter, and the ticks along the top are `1ch` apart. With `first`, the opening mark of each line hangs to the left of the first tick. So the first letters, and the wrapped second lines, all start on that tick. With `none`, the lines that start with a mark are pushed one tick to the right. Change the text size."
    fallback: "Chrome 159 and Firefox 159 don't support `hanging-punctuation`. The lines that start with a quote or bracket begin one tick to the right of the others, as with `none`. The select does nothing. The text size control still works."
    height: 375
    controls:
      - { type: select, prop: --hang, label: hanging-punctuation, options: [first, none], value: first }
      - { type: range, prop: --size, label: Text size, min: 0.9, max: 1.4, step: 0.05, value: 1.15, unit: rem }
  - slug: lyrics
    title: Lyric sheet
    kind: creative
    description: "Backing vocals sit in parentheses, and one line opens with a quote. Each line is its own paragraph, because `first` hangs a mark only at the start of an element's first line. With `first`, the parentheses and the quote mark hang into the margin, so every line's first word starts at the same edge. With `none`, those lines are pushed in. Change the text size."
    fallback: "Chrome 159 and Firefox 159 don't support `hanging-punctuation`. Each line that starts with a parenthesis or a quote mark begins a little to the right of the others, as with `none`. The select does nothing. The text size control still works."
    height: 366
    controls:
      - { type: select, prop: --hang, label: hanging-punctuation, options: [first, none], value: first }
      - { type: range, prop: --size, label: Text size, min: 1, max: 1.75, step: 0.25, value: 1.25, unit: rem }
related: [text-indent-hanging, text-wrap-balance, initial-letter, text-box, quotes]
further:
  - { title: "MDN: hanging-punctuation", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hanging-punctuation" }
  - { title: "CSS Text Module Level 4: hanging-punctuation", url: "https://drafts.csswg.org/css-text-4/#hanging-punctuation-property" }
---

A quote mark at the start of a paragraph pushes the first letter in. The left edge of the text then looks uneven, even when every line starts at the same place. Printers fix that by hanging the mark in the margin. `hanging-punctuation` does the same on the web:

```css
article {
  hanging-punctuation: first allow-end;
}
```

The marks that hang are outside the box. They don't take space in the line, and they don't change the order of the text for screen readers.

### The values

- `first` hangs an opening quote or bracket at the start of an element's first line.
- `last` hangs a closing quote or bracket at the end of an element's last line.
- `allow-end` hangs a full stop or comma at the end of a line, if it wouldn't fit otherwise.
- `force-end` hangs a full stop or comma at the end of every line.
- `none` hangs nothing. It is the default.

You can combine them, such as `first allow-end last`. Use `allow-end` or `force-end`, not both. The property inherits, so you can set it once on an article.

### What Safari draws today

Safari 27.2 hangs opening quotes and brackets with `first`, including the quote marks of a `q` element. It hangs the Japanese full stop 。 and comma 、 with `allow-end`. In tests for this page, Safari 27.2 showed no change with `last`. `force-end` looked the same as `allow-end`, and neither one hung a Latin full stop or comma.

### Leave room for the marks

A hanging mark sits outside the text box. Give the box enough padding or margin to hold it. Otherwise the mark can touch the edge of a card or run off a narrow screen.

### Plan for other browsers

Only Safari supports `hanging-punctuation`. Chrome 159 and Firefox 159 drop the declaration and leave each mark inside the box, as with `none`. That is how text has always looked on the web, so you can add the property today. Don't fake it with a negative `text-indent` to pull the first line out. The indent must match the width of the mark in the current font, and each mark has a different width.

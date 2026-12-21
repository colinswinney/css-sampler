---
title: "text-indent: hanging"
syntax:
  - { text: text-indent, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: 2em, kind: value }
  - { text: " ", kind: punctuation }
  - { text: hanging, kind: value }
  - { text: " ", kind: punctuation }
  - { text: each-line, kind: value }
webFeature: text-indent-hanging
summary: Indent every line of a paragraph except the first. `text-indent` with `hanging` leaves the first line at the edge and moves the rest in, as in a list of sources. Add `each-line`, and every line after a forced line break counts as a first line too.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-indent
supports: "(text-indent: 1em hanging)"
tags: [css, typography]
names: ["text-indent: hanging"]
audiences: [design]
demos:
  - slug: basics
    title: Which lines move
    kind: basics
    description: "The red marks above and below each paragraph show the indent. The top panel has a plain `text-indent`, so only the first line starts at the red marks. The bottom panel adds the keyword you pick. `hanging` flips the rule: the first line starts at the edge, and every other line starts at the red marks. `each-line` also indents the line after the `<br>` element, because it counts as a new first line. `hanging each-line` starts both first lines at the edge and indents the rest. Change the indent to move the red marks."
    fallback: "The bottom panel has no indent at all. The keyword makes the whole value invalid, and `text-indent` inherits, so the panel takes its parent's indent of 0. Every line starts at the edge, whatever the keyword. The top panel still works, and the indent control still moves it. Chrome and Edge before 146, Firefox before 121 and Safari before 15 show this."
    height: 476
    controls:
      - { type: select, prop: --mode, label: Keyword, options: [hanging, each-line, hanging each-line], value: hanging }
      - { type: range, prop: --indent, label: Indent, min: 0.5, max: 4, step: 0.5, value: 2, unit: em }
  - slug: use-case
    title: A list of sources
    kind: use-case
    description: "A list of sources uses a hanging indent, so the author's name at the start of each entry stands out. `text-indent: 2em hanging` keeps the first line at the edge and moves every wrapped line in by `2em`. Before `hanging`, you needed `padding-inline-start: 2em` and `text-indent: -2em` for the same look. Change the indent, or narrow the column so the entries wrap onto more lines."
    fallback: "Every line starts at the edge, so the entries look like plain paragraphs. The gap between entries still keeps them apart. The indent control does nothing, but the column width still works."
    height: 298
    controls:
      - { type: range, prop: --indent, label: Indent, min: 0, max: 4, step: 0.5, value: 2, unit: em }
      - { type: range, prop: --width, label: Column width, min: 16, max: 40, step: 1, value: 32, unit: rem }
  - slug: poem
    title: Turnover lines in a poem
    kind: creative
    description: "When a line of a poem is too long for the page, it wraps, and the part that wraps is pushed in. Printers call that part a turnover. Each line of this poem ends with a `<br>` element. `hanging each-line` starts every line of the poem at the edge and pushes each turnover in by `2em`. With `hanging` alone, a line after a `<br>` is pushed in too, so new lines look like turnovers. `each-line` alone does the opposite: it pushes in the new lines and leaves the turnovers at the edge. Pick `0` to see the poem with no indent, where a turnover looks just like a new line. Narrow the column to make more lines wrap."
    fallback: "Every line starts at the edge, so a turnover looks like a new line of the poem. Every choice looks the same as `0`, because the keywords make the value invalid. The column width still works."
    height: 412
    controls:
      - { type: select, prop: --indent, label: text-indent, options: [2em hanging each-line, 2em hanging, 2em each-line, "0"], value: 2em hanging each-line }
      - { type: range, prop: --width, label: Column width, min: 14, max: 30, step: 1, value: 18, unit: rem }
  - slug: departures
    title: Departures board
    kind: creative
    description: "A departures board sets every line in a monospace font, so each character is exactly `1ch` wide. Each departure starts with its time, a space and the destination. `text-indent: 6ch hanging` keeps that first line at the edge and moves the wrapped stops in by `6ch`, the width of the time and its space. So the times form a column, and the stops line up under the destination. Change the indent, and the stops fall out of line. Narrow the board to make more stops wrap."
    fallback: "Every line starts at the edge, so the wrapped stops run back under the times, and the indent control does nothing. The board width still works. Chrome and Edge before 146, Firefox before 121 and Safari before 15 show this."
    height: 516
    controls:
      - { type: range, prop: --indent, label: Indent, min: 0, max: 10, step: 1, value: 6, unit: ch }
      - { type: range, prop: --width, label: Board width, min: 22, max: 40, step: 1, value: 28, unit: ch }
  - slug: script
    title: A play script
    kind: creative
    description: "A play script puts each speaker's name at the start of their speech. `text-indent: 3em hanging` keeps the name at the edge and pushes the rest of the speech in, so the names form a column you can scan. The stage direction uses `padding` instead, so all its lines move in. Change the indent. At 0, the speech runs back under the names."
    fallback: "Every line of speech starts at the edge, under the speaker's name. The stage direction is still pushed in, because it uses `padding`, so the indent control moves only the stage direction."
    height: 384
    controls:
      - { type: range, prop: --indent, label: Indent, min: 0, max: 6, step: 0.5, value: 3, unit: em }
related: [text-indent-each-line, text-indent, hanging-punctuation, text-wrap-balance, text-box]
further:
  - { title: "MDN: text-indent", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-indent" }
  - { title: "CSS Text Module Level 3: text-indent", url: "https://drafts.csswg.org/css-text-3/#text-indent-property" }
---

`text-indent` has always moved the first line of a block in. Two keywords change which lines it moves:

```css
.sources li {
  text-indent: 2em hanging;
}

.poem p {
  text-indent: 2em hanging each-line;
}
```

- With no keyword, only the first line moves in.
- `hanging` flips that. The first line stays at the edge, and every other line moves in.
- `each-line` treats every line after a forced line break as a first line too.

The keywords can come in any order, before or after the length.

### Forced line breaks only

`each-line` counts a line as a first line only when something forced the break before it. That means a `br` element, or a new line in text with `white-space: pre-line` or `pre-wrap`. A line that wraps because the box is too narrow is not a first line. That difference is what lets the poem demo tell new lines from turnovers.

### The old way

Before `hanging`, a hanging indent took two declarations that cancel out:

```css
.sources li {
  padding-inline-start: 2em;
  text-indent: -2em;
}
```

The padding moves every line in, and the negative indent pulls the first line back. It works, but the two numbers must match, and a missing padding pushes the first line out of the box. With `hanging`, one declaration does the job.

### Plan for other browsers

Chrome and Edge 146, Firefox 121 and Safari 15 support `hanging` and `each-line`. An older browser drops the whole declaration, so it gets no indent at all, not even on the first line. The demos leave it at that, so you see the real feature. On a real site, put the old way first and switch inside an `@supports` check:

```css
.sources li {
  padding-inline-start: 2em;
  text-indent: -2em;
}

@supports (text-indent: 1em hanging) {
  .sources li {
    padding-inline-start: 0;
    text-indent: 2em hanging;
  }
}
```

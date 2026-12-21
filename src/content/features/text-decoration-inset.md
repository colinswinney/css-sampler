---
title: text-decoration-inset
syntax:
  - { text: text-decoration-inset, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: 0.2em, kind: value }
  - { text: " ", kind: punctuation }
  - { text: "-0.5em", kind: value }
webFeature: text-decoration-inset
summary: "Move the start and end of an underline, overline or line-through. A positive length pulls the line in from the edge of the text. A negative length runs it past the text. `auto` pulls both ends in a little, so the lines of two words side by side don't join."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-inset
supports: "(text-decoration-inset: 1px)"
tags: [css, typography]
names: ["text-decoration-inset"]
audiences: [design]
demos:
  - slug: basics
    title: Start and end
    kind: basics
    description: "The dashed lines mark the edges of the word. `text-decoration-inset` takes two lengths. The first moves the start of the line, and the second moves the end. A positive length pulls that end in, and a negative length pushes it out past the dashed line. Change each inset, then switch the line to `line-through` or `overline`. The insets move all three kinds of line."
    fallback: "The red line runs from one dashed line to the other, whatever the insets. Both inset controls do nothing. The line select still works."
    height: 268
    controls:
      - { type: range, prop: --start, label: Start inset, min: -1, max: 1, step: 0.25, value: 0.5, unit: em }
      - { type: range, prop: --end, label: End inset, min: -1, max: 1, step: 0.25, value: 0.5, unit: em }
      - { type: select, prop: --line, label: text-decoration-line, options: [underline, line-through, overline], value: underline }
  - slug: use-case
    title: Current page marker
    kind: use-case
    description: "The link to the current page has `aria-current=\"page\"`. It gets a thick underline with `text-decoration-inset: 0.75em`, so the line becomes a short bar under the middle of the word. Before this property, a bar like this needed a `::after` element with its own size and position. Hover any other link to see its full underline. Change the inset to shorten the bar, or change its thickness."
    fallback: "The bar runs under the whole word, so the current page is still marked. The inset control does nothing. The thickness control still works."
    height: 117
    controls:
      - { type: range, prop: --inset, label: Inset, min: 0, max: 1.25, step: 0.125, value: 0.75, unit: em }
      - { type: range, prop: --bar, label: Bar thickness, min: 0.06, max: 0.3, step: 0.02, value: 0.18, unit: em }
  - slug: red-pen
    title: Red pen edits
    kind: creative
    description: "An editor marks up a letter. Words to cut are in `del` elements, with a line through them. New words are in `ins` elements, with a line under them. A negative `text-decoration-inset` runs each line past both ends of the words, like a quick stroke by hand. Most screen readers don't announce `del` and `ins`, so a hidden word inside each one says deleted or inserted. Change the inset, or switch the style to `double` or `wavy`. When a deletion wraps onto the next line, only its first start and its last end move."
    fallback: "Each line stops exactly at the ends of its words, so the edits look neat, not hand drawn. The inset control does nothing. The style select still works."
    height: 263
    controls:
      - { type: range, prop: --overshoot, label: Inset, min: -0.6, max: 0.2, step: 0.1, value: -0.2, unit: em }
      - { type: select, prop: --style, label: text-decoration-style, options: [solid, double, wavy], value: solid }
  - slug: syllables
    title: Syllables
    kind: creative
    description: "Each syllable is its own `span` with its own underline, and there is no space between the spans. With `text-decoration-inset: 0`, the underlines meet and look like one line. `auto` pulls in both ends of each underline a little, so a small gap shows where one syllable stops and the next one starts. All three browsers do this. A length works differently in Chrome. Firefox 159 and Safari 27.2 pull in both ends of each syllable's underline, so a bigger length makes wider gaps. This matches the spec, because each `span` is its own decorating box. Chrome 159 insets only the start of the first syllable and the end of the last one, as long as the underlines all look the same. In Chrome, the syllables stay joined for every length. Switch `display` to `inline-block` to fix this in Chrome. Each syllable is then a box of its own on the line, so Chrome insets both of its ends, as Firefox and Safari do. An `inline-block` costs something, though. Chrome reads each one as a separate word, so a screen reader would say \"dic tion ar y\". A hidden copy of each whole word gives screen readers \"dictionary\", and the visible syllables have `aria-hidden=\"true\"`. Change the text size too."
    fallback: "The underlines of the syllables meet, so each word has one unbroken line. The inset select does nothing, so the display select changes nothing you can see. The text size control still works."
    height: 359
    controls:
      - { type: select, prop: --gap, label: text-decoration-inset, options: [auto, "0", 0.08em, 0.16em], value: auto }
      - { type: select, prop: --display, label: display, options: [inline, inline-block], value: inline }
      - { type: range, prop: --size, label: Text size, min: 1.5, max: 3, step: 0.25, value: 2, unit: rem }
  - slug: marker
    title: Marker strokes
    kind: creative
    description: "Each key term is a `mark` element with a thick underline in place of a background. The start inset is negative, so the stroke begins before the word. The end inset is positive, so it stops a little short, like a quick swipe with a marker pen. `text-underline-position: under` keeps the stroke below letters such as p. Change either inset."
    fallback: "Each stroke starts and stops exactly at the ends of its word. The inset controls do nothing."
    height: 281
    controls:
      - { type: range, prop: --start, label: Start inset, min: -0.6, max: 0.6, step: 0.1, value: -0.3, unit: em }
      - { type: range, prop: --end, label: End inset, min: -0.6, max: 0.6, step: 0.1, value: 0.2, unit: em }
related: [text-decoration, text-underline-offset, text-decoration-skip-ink, text-underline-position, text-decoration-skip-spaces]
further:
  - { title: "MDN: text-decoration-inset", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-decoration-inset" }
  - { title: "CSS Text Decoration Module Level 4: text-decoration-inset", url: "https://drafts.csswg.org/css-text-decor-4/#text-decoration-inset-property" }
---

An underline normally runs from the first letter of an element to the last. `text-decoration-inset` moves those two ends:

```css
.current {
  text-decoration: underline 0.2em;
  text-decoration-inset: 0.75em;
}

.strike {
  text-decoration: line-through;
  text-decoration-inset: -0.3em;
}
```

- One length moves both ends by the same amount.
- Two lengths move the start, then the end.
- A positive length pulls the line in. A negative length runs it past the text.
- `auto` lets the browser pull both ends in a little.

The property works on underlines, overlines and lines through the text. Start and end follow the writing direction, so in right-to-left text the start is on the right.

### auto keeps lines apart

Two underlined elements with no space between them get one long line. You can't tell where one ends and the next begins. `auto` pulls in each end a little, so a small gap opens between them. The syllables demo shows it.

A length behaves differently here. Firefox 159 and Safari 27.2 apply it to each element, so it opens a gap too. Chrome 159 joins the lines of side by side elements when their color, style and thickness match. It then applies a length only to the two outer ends. Use `auto` when you want the gap in every browser.

### Text that wraps

When an underlined element breaks over two lines, the start inset moves only the start of the first line. The end inset moves only the end of the last line. The ends in the middle stay at the edge of the text.

### Lengths, not percentages

Use lengths such as `em` or `px`. Chrome 159 and Safari 27.2 also accept a percentage of the text's width, but Firefox 159 drops the whole declaration.

### Plan for other browsers

Chrome 159, Firefox 159 and Safari 27.2 all draw the insets. web-features doesn't list Safari yet. A browser without the property draws the line from end to end, as before. Every demo on this page still reads well like that, so you can use the property today with no fallback.

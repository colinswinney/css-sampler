---
title: calc-size() and interpolate-size
syntax:
  - { text: height, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: calc-size, kind: function }
  - { text: "(", kind: punctuation }
  - { text: auto, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: size + 2rem, kind: value }
  - { text: ");", kind: punctuation }
webFeature: calc-size
summary: "Do math on `auto` and the other size keywords, and animate to and from them. `calc-size()` takes a keyword such as `auto` or `max-content` and lets you add to it, scale it or round it. `interpolate-size` lets a plain `height` or `width` slide to `auto`, so a panel can open to fit its content with no script."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-size
supports: "(block-size: calc-size(auto, size)) and (interpolate-size: allow-keywords)"
tags: [css, sizing, animation]
names: ["calc-size()", "interpolate-size"]
audiences: [motion, engineering]
demos:
  - slug: basics
    title: Math on auto
    kind: basics
    description: "The dashed box is the card's content, so its height is the card's `auto` height. `calc-size(auto, …)` calls that height `size` and sets the card's height from a calculation. Pick a calculation. Then change the card width: the text wraps, `size` changes, and the card follows it."
    fallback: The card always fits its text, and the Calculation select changes nothing.
    height: 400
    controls:
      - { type: select, prop: --calc, label: Calculation, options: ["size", "size + 2rem", "size * 1.5", "size / 2", "max(size, 12rem)"], value: "size + 2rem" }
      - { type: range, prop: --width, label: Card width, min: 12, max: 26, step: 1, value: 18, unit: rem }
  - slug: use-case
    title: A FAQ that slides open
    kind: use-case
    description: "Each answer lives in the `details` element's `::details-content`. `interpolate-size: allow-keywords` lets its height slide from `0` to `auto`, and the chevron turns as it opens. Pick an open height. `auto` fits the answer. The `calc-size()` choices add space or set a minimum, and they slide even without `interpolate-size`."
    fallback: Answers open and close at once, with no slide. Every open height choice fits the answer exactly.
    height: 650
    controls:
      - { type: select, prop: --open, label: Open height, options: ["auto", "calc-size(auto, size + 2rem)", "calc-size(auto, max(size, 8rem))"], value: "auto" }
  - slug: typing-reply
    title: Typing reply
    kind: creative
    description: "The reply bubble starts as three typing dots. A keyframe animation grows it to `inline-size: fit-content` and `block-size: auto`, then shrinks it back. With `allow-keywords`, the bubble slides between the two sizes. Switch to `numeric-only`, the default, and the size jumps halfway through each step instead."
    fallback: "The bubble jumps between the dots and the full message. The `interpolate-size` select changes nothing."
    height: 400
    loops: true
    controls:
      - { type: select, prop: --interpolate, label: interpolate-size, options: [allow-keywords, numeric-only], value: allow-keywords }
  - slug: labels
    title: Labels that make room
    kind: creative
    description: "Every item is a radio button. An item that is not chosen shows only its icon. The chosen item grows to `calc-size(max-content, size + Extra room)`, so its label fits with space to spare. Use the arrow keys or click to choose another item. Show every label to grow them all."
    fallback: The chosen item jumps open to fit its label, with no slide, and the Extra room control does nothing. Without style queries, every item but the chosen one shows only its icon.
    height: 300
    controls:
      - { type: select, prop: --labels, label: Show labels on, options: [chosen, all], value: chosen }
      - { type: range, prop: --room, label: Extra room, min: 0, max: 2, step: 0.25, value: 1, unit: rem }
  - slug: notebook
    title: Notebook notes
    kind: creative
    description: "Each note sets its height to `calc-size(auto, round(up, size, var(--line)))`. That rounds its own `auto` height up to a whole number of lines, so its bottom edge sits on a line and the next note starts on one too. Change the line spacing, then turn the snap off and watch the notes drift off the lines."
    fallback: Each note fits its text exactly, so the notes and the gaps between them drift off the lines.
    height: 420
    controls:
      - { type: range, prop: --line, label: Line spacing, min: 20, max: 44, step: 1, value: 28, unit: px }
      - { type: select, prop: --snap, label: Snap to lines, options: ["on", "off"], value: "on" }
related: [interpolate-size, details-content, transition-behavior, round-mod-rem, min-max-clamp, container-style-queries]
further:
  - { title: "Chrome for Developers: Animate to height: auto (and other intrinsic sizing keywords) in CSS", url: "https://developer.chrome.com/docs/css-ui/animate-to-height-auto" }
  - { title: "MDN: interpolate-size", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size" }
  - { title: "MDN: ::details-content", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content" }
  - { title: "CSS Values and Units Level 5: calc-size()", url: "https://drafts.csswg.org/css-values-5/#calc-size" }
---

`calc-size()` does math on a size keyword. The first argument is the basis: `auto`, `min-content`, `max-content` or `fit-content`. The second is a calculation, where the word `size` stands for that basis.

```css
.card {
  block-size: calc-size(auto, size + 2rem);
}
```

The calculation can use `+`, `-`, `*`, `/` and math functions such as `min()`, `max()`, `clamp()` and `round()`. One `calc-size()` holds one keyword only, so `calc-size(auto, size + min-content)` is not valid.

### Animate to auto

A height or width can't usually animate to a keyword. The browser jumps instead. `interpolate-size: allow-keywords` turns on the slide for an element and everything inside it, so many sites set it once on `:root`:

```css
:root {
  interpolate-size: allow-keywords;
}

.panel {
  block-size: 0;
  overflow: clip;
  transition: block-size 0.3s;
}

.panel.open {
  block-size: auto;
}
```

One end of the slide has to be a length or a percentage. A slide from `min-content` to `max-content` still jumps.

A `calc-size()` value slides without `interpolate-size`, because the browser can already do math with it. So use `interpolate-size` for a plain slide to `auto`, and `calc-size()` when the size needs math.

### Open a details element smoothly

The FAQ demo slides open through `::details-content`, the part of a `<details>` element that holds its content. `::details-content` is a separate feature. Chrome, Edge, Firefox and Safari all support it. A closed details element hides that part with `content-visibility: hidden`, so the transition needs `allow-discrete` to keep the content shown until the panel has closed:

```css
details::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  transition: block-size 0.35s, content-visibility 0.35s allow-discrete;
}

details:not([open])::details-content {
  block-size: 0;
}
```

### Plan for other browsers

Only Chrome and Edge support `calc-size()` and `interpolate-size`. Other browsers drop a `calc-size()` declaration, so write a plain keyword first:

```css
block-size: auto;
block-size: calc-size(auto, size + 2rem);
```

A declaration with `var()` parses everywhere, so a plain line before it does not help. Put that declaration inside `@supports (block-size: calc-size(auto, size))`.

Without `interpolate-size`, a slide to `auto` becomes a jump. The layout still ends up the same, so most designs need no other fallback.

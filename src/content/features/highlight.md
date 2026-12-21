---
title: CSS Custom Highlight API
syntax:
  - { text: "::highlight", kind: function }
  - { text: "(", kind: punctuation }
  - { text: find, kind: value }
  - { text: ") { ", kind: punctuation }
  - { text: background-color, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: gold, kind: value }
  - { text: " }", kind: punctuation }
webFeature: highlight
summary: "Style any run of text without wrapping it in an element. A script registers ranges of text with `new Highlight()` and `CSS.highlights`. Then `::highlight()` paints them with a color, a background or an underline. The text and the DOM stay as they are, so the highlights suit search results, spelling marks and syntax colors."
mdn: https://developer.mozilla.org/en-US/docs/Web/API/CSS_Custom_Highlight_API
supports: "selector(::highlight(x))"
tags: [css, javascript, typography, selectors]
names: ["::highlight()"]
audiences: [ux, engineering]
demos:
  - slug: basics
    title: Find on the page
    kind: basics
    description: "Type in the search field. A short script finds every match in the text, makes a `Range` for each one and registers them all as one highlight called find. `::highlight(find)` gives the matches a background and an underline. Pick another highlight color. A highlight is not in the accessibility tree, so the number of matches goes in an `output` that screen readers can reach."
    fallback: "The text shows no highlights with any color, but the number of matches still updates. web-features lists Firefox 140 to 148 with `CSS.highlights` but not `::highlight()`, so nothing paints there. Firefox before 140, Safari before 17.2 and Chrome and Edge before 105 show the same."
    height: 308
    controls:
      - { type: select, prop: --find, label: Highlight color, options: [gold, palegreen, pink, lightblue], value: gold }
  - slug: use-case
    title: Spelling marks
    kind: use-case
    description: "The note is an editable `div`. On every change, a script checks each word against a short list of common misspellings and highlights the ones it finds. `::highlight(spelling)` draws an underline in the style you pick. The underline adds no element around the word, so typing and moving the caret work as normal. The words to check are also listed under the note, so the marks don't carry any meaning that only sighted people get."
    fallback: "The misspelled words have no underline with any style, but the list under the note still updates. web-features lists Firefox 140 to 148 with `CSS.highlights` but not `::highlight()`, so nothing paints there. Firefox before 140, Safari before 17.2 and Chrome and Edge before 105 show the same. Firefox before 136 also can't edit the note, because it lacks `contenteditable=\"plaintext-only\"`."
    height: 222
    controls:
      - { type: select, prop: --squiggle, label: Underline style, options: [wavy, dotted, dashed, double, solid], value: wavy }
  - slug: syntax
    title: Syntax colors
    kind: creative
    description: "The code is one text node with no `span` elements. A script finds the keywords, strings, numbers and comments with regular expressions and registers each kind as its own highlight. The comment contains the keyword `new`, so two highlights cover that word. The comment and string highlights have a higher `priority`, so they paint on top, and `new` keeps the comment color. Turn the hue. Each kind takes a color a third of the way around the color wheel from the last."
    fallback: "The code shows in one color with every hue. web-features lists Firefox 140 to 148 with `CSS.highlights` but not `::highlight()`, so nothing paints there. Firefox before 140, Safari before 17.2 and Chrome and Edge before 105 show the same."
    height: 328
    controls:
      - { type: range, prop: --hue, label: Hue, min: 0, max: 330, step: 30, value: 280, unit: deg }
  - slug: reviewers
    title: Two reviewers
    kind: creative
    description: "Ana and Ben each marked a passage, and the two passages overlap. Elements must nest, so a `mark` around each one can't do this, but two ranges can overlap freely. Each highlight has a see-through background, so the two colors mix to a third color where they overlap. Ana's is pink, or plum in dark mode, and Ben's is green, or rust in dark mode. Ben's highlight also draws an underline. Raise the opacity to `100%`. Ana's highlight has the higher `priority`, so her background now hides Ben's where they overlap. Ben's underline still shows, because `priority` only decides between properties that both highlights set, and only Ben's sets an underline. The list under the text says what each person marked."
    fallback: "The text shows no highlights with any opacity. The list under it still says what each person marked. web-features lists Firefox 140 to 148 with `CSS.highlights` but not `::highlight()`, so nothing paints there. Firefox before 140, Safari before 17.2 and Chrome and Edge before 105 show the same."
    height: 258
    controls:
      - { type: range, prop: --alpha, label: Opacity, min: 30, max: 100, step: 10, value: 60, unit: "%" }
  - slug: rhymes
    title: Rhyme scheme
    kind: creative
    description: "Each highlight covers only the rhyming sound at the end of a line, such as ore in shore and more. A word in a `span` would split in two, but a range can start in the middle of a word. Each rhyme gets its own color and underline style. The letter after each line names the rhyme in text too. Change the underline thickness."
    fallback: "The poem shows in one color, with no underlines, at every thickness. The letters after the lines still show the rhymes. web-features lists Firefox 140 to 148 with `CSS.highlights` but not `::highlight()`, so nothing paints there. Firefox before 140, Safari before 17.2 and Chrome and Edge before 105 show the same."
    height: 426
    controls:
      - { type: range, prop: --line, label: Underline thickness, min: 1, max: 5, step: 1, value: 3, unit: px }
related: [selection, target-text, spelling-grammar-error, mark, highlightsfrompoint]
further:
  - { title: "MDN: ::highlight()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::highlight" }
  - { title: "CSS Custom Highlight API Module Level 1", url: "https://drafts.csswg.org/css-highlight-api-1/" }
  - { title: "WebKit: features in Safari 17.2", url: "https://webkit.org/blog/14787/webkit-features-in-safari-17-2/" }
---

To style part of a text, you used to wrap it in an element, such as `<mark>` or `<span>`. That changes the DOM. Each wrap can split a text node, break up a word, or get in the way of editing. The CSS Custom Highlight API styles a range of text and leaves the DOM alone.

It takes three steps. A script makes a `Range` for each run of text, groups the ranges into a `Highlight`, and registers it under a name. Then CSS styles that name:

```js
const range = new Range();
range.setStart(textNode, 10);
range.setEnd(textNode, 14);
CSS.highlights.set('find', new Highlight(range));
```

```css
::highlight(find) {
  background-color: gold;
  color: #1d1e24;
}
```

### Why it needs JavaScript

CSS has no selector for part of a text node. Only a script can say where a highlight starts and ends. Keep the script small: find the ranges, register them, and leave every color and line to CSS. The demos on this page each use one short script and style everything with `::highlight()`.

Set the start and end of each range on a text node, not on an element. A `TreeWalker` with `NodeFilter.SHOW_TEXT` lists every text node inside an element. When the text changes, as in the spelling demo, build the ranges again and call `CSS.highlights.set()` with the same name. That replaces the old highlight.

### What ::highlight() can style

Only a few properties work inside `::highlight()`:

- `color` and `background-color`
- `text-decoration` and its longhands, such as `text-decoration-style`
- `text-shadow`
- `-webkit-text-stroke-color`, `-webkit-text-fill-color` and `-webkit-text-stroke-width`

Padding, borders, font changes and background images do nothing. A highlight never changes layout, so the text doesn't move when it appears. Custom properties work: every demo on this page sets a highlight color or line with `var()`, in Chrome 159, Firefox 159 and Safari 27.2.

### Overlaps and priority

Ranges in different highlights can overlap, and so can ranges in one highlight. Where two highlights overlap, the one with the higher `priority` paints on top. With a see-through background, both colors show. The two reviewers demo shows an overlap. In the syntax demo, the keyword `new` sits inside a comment, and `priority` gives it the comment color.

### Highlights and accessibility

A highlight is only paint. Screen readers don't announce it, and it isn't in the accessibility tree. So a highlight must never be the only way to tell something:

- Put the same information in text. The find demo shows the number of matches in an `output`. The spelling demo lists the words to check. The rhymes demo writes the rhyme letter after each line.
- If the highlighted text means something on its own, such as a quote the reader picked, use `<mark>` instead.
- Don't rely on color alone. Add an underline or another style, as the find and rhymes demos do.
- Keep the text readable on the highlight. Every highlight on this page keeps its text at 7:1 or more against the color behind it, in both themes.

### Plan for other browsers

Custom highlights work in Chrome and Edge 105, Firefox 149 and Safari 17.2. web-features lists `CSS.highlights` and `new Highlight()` in Firefox 140, and the `::highlight()` selector only from Firefox 149. So in Firefox 140 to 148, a script can register highlights, but nothing paints them. Test for the selector with `@supports selector(::highlight(x))`. Test for the script side with `'highlights' in CSS`.

Without support, the text shows with no highlights. If the highlight matters, give it a fallback in text, as every demo here does. For search results that must stand out, a script can wrap each match in `<mark>` when `CSS.highlights` is missing.

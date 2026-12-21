---
title: "text-wrap: balance and pretty"
syntax:
  - { text: text-wrap, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: balance, kind: value }
  - { text: " | ", kind: punctuation }
  - { text: pretty, kind: value }
webFeature: text-wrap-balance
summary: Choose how the browser breaks text into lines. `balance` makes the lines of a short heading about the same length. `pretty` takes more care at the end of a paragraph, so the last line is not one word on its own.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap
supports: "(text-wrap: balance)"
tags: [css, typography]
names: ["text-wrap: balance", "text-wrap: pretty"]
audiences: [design]
demos:
  - slug: basics
    title: Default, balance and pretty
    kind: basics
    description: "Both panels hold the same heading and paragraph. The blue rule under each line shows how long that line is, and the dashed line is the edge of the box. The top panel uses the default, `wrap`, so winter and water each sit alone on a last line. The bottom panel uses the value you pick. `balance` makes the lines of each block about the same length. `pretty` fixes only the end of each block, so the last line gets a second word. In Safari, `pretty` looks at every line, so more words move. Change the box width to see where each value helps."
    fallback: "Chrome before 114, Firefox before 121 and Safari before 17.5 support neither value, so the two panels match with every value. Firefox 159, Chrome 114 to 116 and Safari before 26 support `balance` but not `pretty`. There, `balance` works, and with `pretty` the two panels match. The box width works everywhere."
    height: 561
    controls:
      - { type: select, prop: --wrap, label: text-wrap, options: [balance, pretty, wrap], value: balance }
      - { type: range, prop: --width, label: Box width, min: 14, max: 36, step: 1, value: 21, unit: rem }
  - slug: use-case
    title: An article page
    kind: use-case
    description: "An article can use both values. The headline, the line under it and the pull quote are short, so they get `balance`. The two paragraphs are long, so they get `pretty`. With `balance`, the headline's three lines are about the same length, and winter no longer sits alone. With `pretty`, neither paragraph ends with one word on its own. Switch either select to `wrap` and compare. Change the column width, and the lines break in new places."
    fallback: "In Chrome before 114, Firefox before 121 and Safari before 17.5, every block wraps as with `wrap`. The headline ends with winter alone, and each paragraph ends with one word. Firefox 159, Chrome 114 to 116 and Safari before 26 balance the headline, the line under it and the quote. They don't support `pretty`, so each paragraph still ends with one word. The column width works everywhere."
    height: 537
    controls:
      - { type: select, prop: --head, label: Headline and quote, options: [balance, wrap], value: balance }
      - { type: select, prop: --body, label: Paragraphs, options: [pretty, wrap], value: pretty }
      - { type: range, prop: --width, label: Column width, min: 16, max: 40, step: 1, value: 30, unit: rem }
  - slug: subtitles
    title: Film subtitles
    kind: creative
    description: "Subtitles sit centered at the bottom of the screen, with a black box behind each line. With `wrap`, the first line is full and the second is short, so the caption looks lopsided. `balance` splits the words into lines of about the same length, which are quicker to read. In Chrome, `pretty` changes nothing here, because the last line already holds more than one word. Safari's `pretty` looks at every line, so it evens them out a little. Make the screen narrower, and `balance` keeps the lines even, even when the caption needs three."
    fallback: "In Chrome before 114, Firefox before 121 and Safari before 17.5, the caption wraps as with `wrap`, with a full first line and a short second line. Firefox 159 balances the caption. It doesn't support `pretty`, so `pretty` looks the same as `wrap` there. The screen width works everywhere."
    height: 438
    controls:
      - { type: select, prop: --wrap, label: text-wrap, options: [balance, wrap, pretty], value: balance }
      - { type: range, prop: --screen, label: Screen width, min: 50, max: 100, step: 5, value: 100, unit: "%" }
  - slug: poster
    title: Gig poster
    kind: creative
    description: "A poster centers its text, so uneven lines stand out. With `wrap`, the headline fills two lines and leaves warehouse alone on the third. `balance` spreads the words over three lines of about the same length. The note under the rule gets two even lines too. Change the headline size. At the largest sizes, each line holds only two or three words, and `balance` has nothing left to even out. On a narrow screen, the headline stops growing, so the longest word still fits."
    fallback: "In Chrome before 114, Firefox before 121 and Safari before 17.5, the headline and the note wrap as with `wrap`, so warehouse sits alone at the default size. Firefox 159 supports `balance`, so it shows this demo as described. The size control works everywhere."
    height: 355
    controls:
      - { type: select, prop: --wrap, label: text-wrap, options: [balance, wrap], value: balance }
      - { type: range, prop: --size, label: Headline size, min: 1.75, max: 3.5, step: 0.25, value: 2.5, unit: rem }
  - slug: chat
    title: Chat bubbles
    kind: creative
    description: "Each message is longer than one line, so every bubble is as wide as the maximum. With `wrap`, three of the four messages end with one word on its own line. `pretty` moves a word down to join it. `balance` evens out every line, so the lines get shorter and leave empty space at the end of each bubble. `text-wrap` never changes the width of a box, only where its lines break. That is why `balance` suits text with no visible box around it. Change the bubble width to try each value at other sizes."
    fallback: "In Chrome before 114, Firefox before 121 and Safari before 17.5, every value wraps as with `wrap`, so three messages end with one word alone. Firefox 159, Chrome 114 to 116 and Safari before 26 support `balance` but not `pretty`. There, `pretty` looks the same as `wrap`. The width control works everywhere."
    height: 448
    controls:
      - { type: select, prop: --wrap, label: text-wrap, options: [pretty, balance, wrap], value: pretty }
      - { type: range, prop: --bubble, label: Bubble maximum width, min: 10, max: 24, step: 1, value: 15, unit: rem }
related: [text-wrap, text-wrap-pretty, text-indent-hanging, text-box, hyphens]
further:
  - { title: "Chrome for Developers: CSS text-wrap: balance", url: "https://developer.chrome.com/docs/css-ui/css-text-wrap-balance" }
  - { title: "Chrome for Developers: CSS text-wrap: pretty", url: "https://developer.chrome.com/blog/css-text-wrap-pretty" }
  - { title: "WebKit: Better typography with text-wrap pretty", url: "https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/" }
  - { title: "CSS Text Module Level 4: text-wrap-style", url: "https://drafts.csswg.org/css-text-4/#text-wrap-style" }
---

By default, the browser fills each line with as many words as fit, then starts the next one. That is fast, but it can leave one short word alone on the last line. `text-wrap` gives you two other ways to break lines:

```css
h1,
h2,
blockquote {
  text-wrap: balance;
}

p,
li {
  text-wrap: pretty;
}
```

- `wrap` is the default. Each line takes as many words as fit.
- `balance` makes every line about the same length. Use it on short text, such as headings, captions and pull quotes.
- `pretty` checks the end of a block and avoids a last line with one word. Use it on paragraphs and list items.

### balance: even lines for short text

`balance` keeps the same number of lines as `wrap`, but moves words so the lines are about the same length. A heading that would end with one word on its own gets an even shape instead.

Balancing costs more work than normal wrapping, so browsers limit it. Chrome 159 balances only blocks of 6 lines or fewer. A longer block wraps as normal. Firefox 159 and Safari 27.2 still balance a block of 7 lines. Don't set `balance` on every element. Keep it for short text.

### pretty: no lonely last word

`pretty` lets the browser take more care with line breaks, at a small cost in speed. The browsers use it in different ways:

- Chrome looks at the last four lines of a block. In these demos, it changed the lines only when the last line held one word.
- Safari looks at the whole paragraph. It often moves words on every line, and the result can look close to `balance`.

Either way, the text stays readable, so you can use `pretty` on body text without a fallback.

### The box keeps its width

`text-wrap` changes where lines break, not how wide the box is. A heading with `balance` has shorter lines, but its box still fills the same width. Inside a box with a background or a border, such as a chat bubble or a button, that leaves empty space at the end of the lines. The chat bubbles demo shows this.

### More values

`text-wrap` is a shorthand for two properties:

- `text-wrap-mode` is `wrap` or `nowrap`. `nowrap` keeps text on one line, as `white-space: nowrap` does.
- `text-wrap-style` is `auto`, `balance`, `pretty` or `stable`. `stable` stops the lines above the cursor from moving while someone types in an editable area.

So `text-wrap: balance` sets the mode to `wrap` and the style to `balance`. Setting `text-wrap-style` on its own leaves the mode alone.

### Plan for other browsers

`balance` works in Chrome and Edge 114, Firefox 121 and Safari 17.5. `pretty` works in Chrome and Edge 117 and Safari 26. Firefox 159 doesn't support `pretty` yet. The support line and the Baseline badge at the top of this page follow only `balance`, so they show Firefox as supported and the feature as widely available. A browser that doesn't know a value drops the declaration, and the text wraps as normal. Nothing breaks, so no `@supports` check is needed.

The demos set the value with `var()`. A browser can't check that value until it computes the style, so it can't drop the declaration. `text-wrap-mode` and `text-wrap-style` are inherited, so the text takes its parent's value instead. In these demos the parent wraps as normal, so the result looks the same as a dropped declaration.

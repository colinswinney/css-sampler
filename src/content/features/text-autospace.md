---
title: text-autospace
syntax:
  - { text: text-autospace, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: normal, kind: value }
webFeature: text-autospace
summary: "Add a small space where Chinese or Japanese text meets Latin letters or digits. Typesetters put about an eighth of an em there, so the two scripts don't touch. `text-autospace: normal` adds that space for you, with no typed spaces in the HTML."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace
supports: "(text-autospace: normal)"
tags: [css, typography]
names: ["text-autospace"]
audiences: [design]
demos:
  - slug: basics
    title: Space between scripts
    kind: basics
    description: "Both panels hold the same Japanese sentence, with HTML, CSS and two numbers in it. The top panel has `no-autospace`, so the Latin letters and digits touch the Japanese characters. The bottom panel uses the value you pick. `normal` adds a small space wherever the two scripts meet. `ideograph-alpha` adds it only next to letters, and `ideograph-numeric` only next to digits. No space appears after the comma, because the comma already carries its own space. On a wide screen, each panel fits the sentence on one line, so the bottom line ends further right by the width of the gaps. On a narrow screen, the sentence wraps, and the gaps can move a word to the next line. Change the text size, and the panels grow with it."
    fallback: "Chrome 159 supports only `normal` and `no-autospace`. There, `normal` works, but with `ideograph-alpha` or `ideograph-numeric` the two panels match. A browser without `text-autospace` shows both panels the same with every value. The text size control works everywhere."
    height: 301
    controls:
      - { type: select, prop: --space, label: text-autospace, options: [normal, ideograph-alpha, ideograph-numeric, no-autospace], value: normal }
      - { type: range, prop: --size, label: Text size, min: 1.25, max: 2.25, step: 0.25, value: 2, unit: rem }
  - slug: use-case
    title: A Japanese tech article
    kind: use-case
    description: "A Japanese article about CSS is full of English words, numbers and `code` elements. Writers often type spaces around them by hand, but a full space is too wide, and nobody types them the same way every time. Here the HTML has no spaces. `text-autospace: normal` on the article adds a narrow one wherever Japanese meets a Latin word or a digit. Chrome 159 also adds one on both sides of each `code` element. Firefox 159 and Safari 27.2 add one only after a `code` element, not before it. Switch to `no-autospace` to compare, or narrow the column."
    fallback: "The Latin words, digits and code touch the Japanese characters next to them, as with `no-autospace`. The text still reads, only tighter. The column width still works."
    height: 285
    controls:
      - { type: select, prop: --space, label: text-autospace, options: [normal, no-autospace], value: normal }
      - { type: range, prop: --width, label: Column width, min: 16, max: 36, step: 1, value: 30, unit: rem }
  - slug: departures
    title: Station departures board
    kind: creative
    description: "A board at a Japanese station lists times, train numbers and platforms. Each one joins digits to a Japanese character, as in 23号, train 23. `ideograph-numeric` adds a space only where a digit meets a Japanese character, so the numbers stand apart. `ideograph-alpha` adds it only next to letters, so only the test train, N700S系, changes. `normal` does both. Change the text size."
    fallback: "Chrome 159 supports only `normal` and `no-autospace`. There, `normal` spaces out the digits and letters, but `ideograph-numeric` and `ideograph-alpha` look the same as `no-autospace`. A browser without `text-autospace` shows the digits touching the Japanese characters with every value."
    height: 331
    controls:
      - { type: select, prop: --space, label: text-autospace, options: [ideograph-numeric, ideograph-alpha, normal, no-autospace], value: ideograph-numeric }
      - { type: range, prop: --size, label: Text size, min: 1, max: 1.5, step: 0.125, value: 1.25, unit: rem }
  - slug: vertical
    title: A vertical book page
    kind: creative
    description: "This page uses `writing-mode: vertical-rl`, like a Japanese book. The lines run top to bottom, and the Latin letters and digits turn on their side. `text-autospace` works in vertical text too. With `normal`, a small space opens above and below CSS, LED and each digit. Pick `ideograph-alpha` or `ideograph-numeric` to space only the letters or only the digits. Change the text size."
    fallback: "Chrome 159 supports only `normal` and `no-autospace`, so `ideograph-alpha` and `ideograph-numeric` look the same as `no-autospace` there. A browser without `text-autospace` shows the letters and digits touching the Japanese characters with every value. The page still reads top to bottom."
    height: 360
    controls:
      - { type: select, prop: --space, label: text-autospace, options: [normal, ideograph-alpha, ideograph-numeric, no-autospace], value: normal }
      - { type: range, prop: --size, label: Text size, min: 1, max: 1.6, step: 0.1, value: 1.3, unit: rem }
  - slug: chat
    title: Chat in two languages
    kind: creative
    description: "Many people mix English words into Chinese chat. One message here has typed spaces around office, and the others have none. `text-autospace: normal` adds a narrow space to the messages without spaces. It adds nothing where a space is already typed, so the message with typed spaces stays wider. Switch to `no-autospace`, and the English words touch the Chinese characters. Change the text size."
    fallback: "Chrome 159 supports only `normal` and `no-autospace`, so `ideograph-alpha` and `ideograph-numeric` look the same as `no-autospace` there. A browser without `text-autospace` shows the English words touching the Chinese characters with every value. Only the message with typed spaces has gaps."
    height: 288
    controls:
      - { type: select, prop: --space, label: text-autospace, options: [normal, ideograph-alpha, ideograph-numeric, no-autospace], value: normal }
      - { type: range, prop: --size, label: Text size, min: 1, max: 1.5, step: 0.125, value: 1.125, unit: rem }
related: [text-spacing-trim, word-break-auto-phrase, writing-mode, ruby, text-emphasis]
further:
  - { title: "MDN: text-autospace", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-autospace" }
  - { title: "CSS Text Module Level 4: text-autospace", url: "https://drafts.csswg.org/css-text-4/#text-autospace-property" }
  - { title: "W3C: Requirements for Japanese Text Layout", url: "https://www.w3.org/TR/jlreq/" }
  - { title: "W3C: Requirements for Chinese Text Layout", url: "https://www.w3.org/TR/clreq/" }
---

Chinese and Japanese text has no spaces between words. When a Latin word or a number sits inside it, the two scripts touch. Typesetters fix that with a narrow space, about an eighth of an em, on each side. Typing a full space is a common workaround, but it is too wide, and it ends up in copied text. `text-autospace` adds the narrow space at layout time instead:

```css
:lang(ja),
:lang(zh) {
  text-autospace: normal;
}
```

The space is not a character. It doesn't appear in copied text, and screen readers don't announce it.

### Which values do what

- `normal` adds the space next to both letters and digits.
- `ideograph-alpha` adds it only between Chinese or Japanese characters and letters, such as CSS.
- `ideograph-numeric` adds it only between those characters and digits, such as 2026年.
- `no-autospace` adds no space.
- `auto` lets the browser choose. In tests for this page, it added no space in Firefox 159 or Safari 27.2.
- `insert` adds space only where the HTML has none. It can follow a category, such as `ideograph-alpha insert`. On its own, it added no space in Firefox 159 or Safari 27.2. With `ideograph-alpha`, Safari 27.2 added the space, but Firefox 159 did not.

The property inherits, so you can set it once on `html` or on an article. It never adds a space where the HTML already has one. It never adds one next to full-width punctuation, such as 、 and 。, because those characters already carry their own space.

### Off by default

In Chrome 159, Firefox 159 and Safari 27.2, text gets no extra space until you ask for it. Turn it on with `normal`.

### Elements inside the text

The space also belongs between a Japanese character and an inline element, such as `code` or `a`. Browsers differ here:

- Chrome 159 adds the space on both sides of the element.
- Safari 27.2 adds it after the element, but not before it.
- Firefox 159 adds it at both edges of a plain element, such as `span`. Its built-in styles set `no-autospace` on `code`, `kbd`, `samp` and `pre`, so it adds no space at the start of those.

### Plan for other browsers

Chrome 159 supports only `normal` and `no-autospace`. Firefox 159 and Safari 27.2 also support `ideograph-alpha`, `ideograph-numeric`, `auto` and `insert`. No tested browser supports `punctuation` or `replace` yet. The badge says limited availability, because web-features 3.49.0 counts every value. Chrome lacks four of them, so the badge lists no Chrome version. It lists Safari 27, the first Safari with `insert`. The property itself, with `normal` and `no-autospace`, has been Baseline newly available since November 2025. Chrome and Edge 140, Firefox 145 and Safari 18.4 support it. The support check on this page tests `normal`, so Chrome 159 shows the "yes" message. In Chrome, the `ideograph-` values act like `no-autospace`. The departures board starts on `ideograph-numeric`, so in Chrome it shows no space until you pick `normal`. A browser without the property shows the text with no extra space. That is how the web has always looked, so it is safe to add `text-autospace: normal` now.

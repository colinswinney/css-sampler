---
title: text-box
syntax:
  - { text: text-box, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: trim-both, kind: value }
  - { text: " ", kind: punctuation }
  - { text: cap alphabetic, kind: value }
webFeature: text-box
summary: Trim the space above and below text, so a box ends where the letters end. `text-box` with `trim-both cap alphabetic` cuts the top down to the capital letters and the bottom up to the baseline. Padding, gaps and centering then line up with the letters you see.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box
supports: "(text-box: trim-both cap alphabetic)"
tags: [css, typography, spacing]
names: ["text-box", "text-box-trim", "text-box-edge"]
audiences: [design]
demos:
  - slug: basics
    title: Trim the space around text
    kind: basics
    description: "The tinted box with the dashed line is the paragraph. Its line height of 1.4 adds space above and below the word, and the font adds more. `text-box-trim` picks the side to trim. `text-box-edge` picks where to cut: `cap` is the top of the capitals, `ex` is the top of a lowercase x, and `text` is the top and bottom of the font itself. `alphabetic` is the baseline. With `trim-both cap alphabetic`, the box starts at the top of the S and ends on the baseline, so the p hangs below it."
    fallback: "The box keeps its full height, with space above and below the word, as with `none`. Both selects do nothing. Chrome and Edge before 133, Safari before 18.2 and Firefox before 154 show this."
    height: 191
    controls:
      - { type: select, prop: --trim, label: text-box-trim, options: [trim-both, trim-start, trim-end, none], value: trim-both }
      - { type: select, prop: --edge, label: text-box-edge, options: [cap alphabetic, ex alphabetic, text], value: cap alphabetic }
  - slug: use-case
    title: Buttons and badges
    kind: use-case
    description: "A pill looks right when the space above the text matches the space below it. The font adds its own space, so equal padding rarely looks equal. Here each label has `text-box: trim-both cap alphabetic`. The padding now runs from the top of the capitals and from the baseline, so each pill gets shorter and the text sits in the middle. The plus icon is one cap tall, so it lines up with the trimmed capitals. Switch to `normal` to see the height the font adds. The padding stays at 1rem or more, so the button is always at least 44px tall."
    fallback: "The labels keep the space the font adds, as with `normal`, so each pill is taller. The padding control still works."
    height: 142
    controls:
      - { type: select, prop: --box, label: text-box, options: [trim-both cap alphabetic, normal], value: trim-both cap alphabetic }
      - { type: range, prop: --pad, label: Padding, min: 1, max: 1.5, step: 0.05, value: 1.1, unit: rem }
  - slug: contents
    title: A contents page
    kind: creative
    description: "Each row starts at a red rule, and the page number and the title both start at the top of the row. A big number has more space above its digits than a small title has above its letters. Without trimming, the number starts lower than the title. `text-box: trim-start cap alphabetic` cuts that space off both, so their tops line up at any size. Change the number size, then switch to `normal`."
    fallback: "The numbers start lower than the titles, as with `normal`. Bigger numbers start lower still. The size control still works."
    height: 363
    controls:
      - { type: select, prop: --box, label: text-box, options: [trim-start cap alphabetic, normal], value: trim-start cap alphabetic }
      - { type: range, prop: --num, label: Number size, min: 2, max: 5, step: 0.25, value: 3.5, unit: rem }
  - slug: now-playing
    title: Now playing
    kind: creative
    description: "A music player often sets the song details beside the cover art, and the text should start at the cover's top edge and end at its bottom edge. The gray guides mark those edges. The text column stretches to the cover's height, with the first line at the top and the last at the bottom. Each line has `text-box: trim-both cap alphabetic`, so the capitals of Now playing touch the top guide, and the baseline of the last line sits on the bottom guide. Switch to `normal`, and the space the font adds pushes the text inside the guides. Change the cover size, and the lines spread out to match. On a narrow screen, the cover stops growing at 40% of the width."
    fallback: "The lines keep the space their font adds, as with `normal`. The capitals start below the top guide, and the last baseline sits above the bottom guide. The cover size still spreads the lines out. Chrome and Edge before 133, Safari before 18.2 and Firefox before 154 show this."
    height: 200
    controls:
      - { type: select, prop: --box, label: text-box, options: [trim-both cap alphabetic, normal], value: trim-both cap alphabetic }
      - { type: range, prop: --cover, label: Cover size, min: 5, max: 9, step: 0.5, value: 7, unit: rem }
  - slug: lockup
    title: Logo lockup
    kind: creative
    description: "A logo often stacks a big name over a small word, with a set gap between them. The red bar is the gap you set. Both words have `text-box: trim-both cap alphabetic`, so the space from the baseline of Bramble Bay to the top of Bakery matches the bar. Switch to `normal`, and the space the fonts add makes the gap much bigger than the bar. Set the gap to 0, and the words touch."
    fallback: "The words keep the space their fonts add, as with `normal`, so the gap between them is bigger than the red bar. The gap control still adds space."
    height: 230
    controls:
      - { type: range, prop: --gap, label: Gap, min: 0, max: 2, step: 0.25, value: 1, unit: rem }
      - { type: select, prop: --box, label: text-box, options: [trim-both cap alphabetic, normal], value: trim-both cap alphabetic }
related: [cap, lh, initial-letter, text-wrap-balance, text-indent-hanging, font-size-adjust]
further:
  - { title: "Chrome for Developers: CSS text-box-trim", url: "https://developer.chrome.com/blog/css-text-box-trim" }
  - { title: "MDN: text-box-edge", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge" }
  - { title: "CSS Inline Layout Module Level 3: text-box", url: "https://drafts.csswg.org/css-inline-3/#leading-trim" }
---

Every line of text has space above and below the letters. Part of it comes from `line-height`. The rest comes from the font, which leaves room for accents and for letters such as p and g. That space makes text look off-center in a button, and it makes a gap look bigger than the number you set. `text-box` trims it:

```css
.badge {
  padding: 0.75rem 1rem;
  text-box: trim-both cap alphabetic;
}
```

Now the padding starts at the top of the capital letters and at the baseline, so the badge looks as even as its numbers say.

### Two parts: what to trim and where to cut

`text-box` is a shorthand for two properties.

`text-box-trim` picks the side:

- `none` is the default. Nothing is trimmed.
- `trim-start` trims above the first line.
- `trim-end` trims below the last line.
- `trim-both` trims both.

`text-box-edge` picks where to cut. The first keyword is for the top, and the second is for the bottom:

- `cap` is the top of the capital letters.
- `ex` is the top of a lowercase x.
- `text` is the top or bottom of the font itself. It removes only the extra space from `line-height`.
- `alphabetic` is the baseline.

`cap alphabetic` suits most text in Latin script. Always give both edges, even when you trim only one side. `text-box: normal` turns trimming off.

Safari 27.2 and Firefox 159 also accept the `ideographic` and `ideographic-ink` edges for Chinese, Japanese and Korean text. Chrome 159 doesn't.

### Only the first and last lines

Trimming changes the top of the first line and the bottom of the last line. The lines in between keep their full `line-height`, so a paragraph still reads well. Of the two properties, `text-box-edge` inherits, but `text-box-trim` doesn't. Set the trim on the element that holds the text, such as the label inside a button, not on the button.

Letters that reach past the edge still show. With `alphabetic`, the tail of a p or g hangs below the box. Keep that in mind when a trimmed box sits close to the next element.

### Line text up with an image

Trimming matters most when text sits beside something with hard edges, such as a photo or cover art. The now playing demo stretches its text column to the cover's height and trims every line:

```css
.info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.info p {
  text-box: trim-both cap alphabetic;
}
```

The first line's capitals start at the cover's top edge, and the last line's baseline sits on its bottom edge. Without trimming, the font's extra space leaves a gap at both ends, and you would need to guess negative margins for each font.

### Plan for other browsers

Chrome and Edge 133, Safari 18.2 and Firefox 154 support `text-box`, `text-box-trim` and `text-box-edge`. The badge still says limited, because web-features 3.49.0 doesn't list Firefox for the edge keywords, such as `cap` and `alphabetic`. Firefox 159 accepts them and trims as Chrome and Safari do. A browser without support drops the declaration, and the text keeps its usual space. Buttons get a little taller and gaps get a little bigger, but nothing breaks. Most designs need no fallback.

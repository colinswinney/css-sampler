---
title: text-fit
syntax:
  - { text: text-fit, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: grow, kind: value }
  - { text: " ", kind: punctuation }
  - { text: per-line-all, kind: value }
  - { text: " ", kind: punctuation }
  - { text: 300%, kind: value }
webFeature: text-fit
summary: "Scale text so it fills the width of its box. `grow` makes text that is too short bigger, and `shrink` makes text that is too long smaller. A second keyword picks one scale for the whole block, or one for each line. A percentage sets the limit, so a short word never grows huge."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-fit
supports: "(text-fit: grow)"
tags: [css, typography]
names: ["text-fit"]
audiences: [design]
demos:
  - slug: basics
    title: Grow and shrink
    kind: basics
    description: "The dashed lines mark the edges of each box. With `grow`, each line gets bigger until it fills the width, so the short line grows more than the long one. `shrink` only acts on text that is wider than its box, so at this width nothing changes. Make the box narrower than the long line. Then `shrink` scales it down to fit, while `grow` and `none` leave it cut off at the edge. Each line has `white-space: nowrap`, because wrapped text never runs past the edge, so `shrink` would have nothing to do."
    fallback: "Both lines keep their base size with every value, and the select does nothing. When the box is narrower than a line, the line is cut off at the edge. Firefox 159, Safari 27.2 and Chrome and Edge before 150 show this. The box width works everywhere."
    height: 179
    controls:
      - { type: select, prop: --fit, label: text-fit, options: [grow, shrink, none], value: grow }
      - { type: range, prop: --width, label: Box width, min: 10, max: 30, step: 1, value: 22, unit: rem }
  - slug: use-case
    title: Name badges
    kind: use-case
    description: "Each name sets `text-fit: grow` with a limit. Maximilian grows until it fills the badge. Jo would need to grow far more, so it stops at the limit and stays centered. Without a limit, Jo would grow taller than the badge. Raise the limit, or change the badge width. The computed `font-size` stays at `1.25rem`, so `em` padding does not grow with the name."
    fallback: "Every name keeps its base size of `1.25rem`, centered in its badge. The limit does nothing. Firefox 159, Safari 27.2 and Chrome and Edge before 150 show this. The badge width works everywhere."
    height: 276
    controls:
      - { type: range, prop: --cap, label: Growth limit, min: 100, max: 400, step: 25, value: 250, unit: "%" }
      - { type: range, prop: --width, label: Badge width, min: 9, max: 16, step: 0.5, value: 12, unit: rem }
  - slug: poster
    title: Gig poster
    kind: creative
    description: "The heading has a `br` after each line. `per-line-all` scales every line toward the full width, so a short word like Owls grows much larger than the last line. The growth limit stops The and Owls short of the edge at `600%`. Raise it to `1000%`, and The fills the width too. Lower it, and every short line stops growing sooner. `consistent` uses one scale for the whole heading, so the longest line fills the width and the others stay in proportion. `per-line` skips the last line and every line that ends with a forced break, so here nothing grows at all. With `consistent`, the longest line reaches the edge first, so a limit above about `300%` changes nothing. Change the poster width, and each line scales again."
    fallback: "The heading stays at `1rem` with every line mode and growth limit, in four short lines, so it reads like a small label. Firefox 159, Safari 27.2 and Chrome and Edge before 150 show this. The poster width works everywhere."
    height: 558
    controls:
      - { type: select, prop: --mode, label: Line mode, options: [per-line-all, consistent, per-line], value: per-line-all }
      - { type: range, prop: --cap, label: Growth limit, min: 100, max: 1000, step: 50, value: 600, unit: "%" }
      - { type: range, prop: --width, label: Poster width, min: 14, max: 30, step: 1, value: 22, unit: rem }
  - slug: departures
    title: Departure board
    kind: creative
    description: "Each destination sits in a fixed column with `white-space: nowrap` and `overflow: clip`. `text-fit: shrink` scales a long name down until it fits. The smallest size is the limit: a name that would need to shrink more stays at that size and is cut off. At the default of `60%`, every name fits. On a narrow board, each name moves to its own line, so it needs to shrink less. The platform number has a hidden label, so screen readers say Platform 7, not just 7. Raise the smallest size, and the longest names stop shrinking sooner and are cut off. At `100%`, nothing shrinks. Albany never grows, because `shrink` only makes text smaller."
    fallback: "Every destination keeps its full size. A name longer than its column is cut off at the edge, with every smallest size. Firefox 159, Safari 27.2 and Chrome and Edge before 150 show this. The board width works everywhere."
    height: 276
    controls:
      - { type: range, prop: --min, label: Smallest size, min: 60, max: 100, step: 10, value: 60, unit: "%" }
      - { type: range, prop: --width, label: Board width, min: 18, max: 34, step: 1, value: 22, unit: rem }
  - slug: manifesto
    title: Studio rules
    kind: creative
    description: "Each rule is a list item that wraps on its own, with no forced breaks. The browser breaks the lines at the base size first, then scales them. `consistent` gives each rule one scale, so a short rule grows until it fills the width, and the long rule keeps its two lines in proportion. `per-line-all` scales every line on its own, so the last three words of the long rule grow the most, up to the limit. `per-line` skips the last line of each rule, so only the first line of the long rule grows. At the default limit of `150%`, the first rule stops short of the edge. Raise the limit, and it fills the width too."
    fallback: "Each rule wraps at its base size of `1.1rem`, with every line mode and limit. Firefox 159, Safari 27.2 and Chrome and Edge before 150 show this. The width works everywhere."
    height: 254
    controls:
      - { type: select, prop: --mode, label: Line mode, options: [consistent, per-line-all, per-line], value: consistent }
      - { type: range, prop: --cap, label: Growth limit, min: 100, max: 300, step: 25, value: 150, unit: "%" }
      - { type: range, prop: --width, label: Width, min: 14, max: 30, step: 1, value: 22, unit: rem }
related: [text-wrap-balance, text-box, font-size-adjust, container-queries]
further:
  - { title: "Chrome 150 release notes: CSS text-fit property", url: "https://developer.chrome.com/release-notes/150" }
  - { title: "CSS Text Module Level 4: text-fit", url: "https://drafts.csswg.org/css-text-4/" }
---

Fitting a headline to its box used to need a script. The script measured the text, then set a new `font-size`, and did it again on every resize. `text-fit` does this during layout, so it stays right when the box, the text or the font changes:

```css
h1 {
  font-size: 2rem;
  white-space: nowrap;
  text-fit: grow 300%;
}
```

The value has up to three parts, in this order:

- `grow`, `shrink` or `none`. `grow` scales text up when it is narrower than the box. `shrink` scales text down when it is wider. `none` is the default. You can't combine `grow` and `shrink`.
- `consistent`, `per-line` or `per-line-all`. This picks how the lines of a block scale. `consistent` is the default.
- A percentage, the limit. For `grow`, it is the largest scale, such as `300%`. For `shrink`, it is the smallest, such as `60%`.

### One scale or one per line

- `consistent` gives the whole block one scale, set by its longest line. The block grows until that line fills the width, and every other line keeps its proportion.
- `per-line` scales each line on its own, so each one fills the width. It skips the last line and any line that ends with a forced break, such as a `br`. That keeps the end of a paragraph from growing huge.
- `per-line-all` scales every line, the last one too.

For a heading with a `br` after each line, use `per-line-all`. With `per-line`, every line ends with a forced break or is the last line, so nothing grows. The gig poster demo shows this.

### What scales and what doesn't

The browser scales the text, not the box or the property. The computed `font-size` doesn't change, so `em` padding and margins keep their size. The line boxes do grow, so the block gets taller as its text grows.

`text-fit` fills the content box. It needs a width that doesn't depend on the text. A box with `width: fit-content`, or a flex item sized by its content, is already as wide as its text, so nothing scales.

`shrink` only matters for text that would run past the edge. Wrapped text breaks onto a new line instead, so `shrink` usually goes with `white-space: nowrap`. In Chrome 159, `text-overflow: ellipsis` stops `shrink` from painting the smaller text: the text keeps its full size and the ellipsis shrinks. Use `overflow: clip` instead.

### Always set a limit

Without a limit, a very short word can grow until it is many times taller than the rest of the page. Set a percentage, such as `grow 300%`, so the text stops growing at a size the design can hold. With `shrink`, the percentage stops text from shrinking until nobody can read it. Text that would need to go past the limit stays at the limit, so plan what happens then, such as a clip.

Set the base `font-size` to the size that works without `text-fit`. That base is what every other browser shows.

### Plan for other browsers

web-features lists Chrome and Edge 150 as the first versions with `text-fit`. Every value on this page works in Chrome 159. Firefox 159 and Safari 27.2 don't support it. They drop the declaration, so text keeps its base size. Nothing breaks, so you don't need an `@supports` check, but choose a base size and a wrap or clip that reads well on its own.

For forced lines, a short script can measure each line and set a scale in other browsers. For text that wraps on its own, nothing can know the line breaks before layout, so let it wrap at a size that scales with the container, such as `clamp(1.5rem, 1rem + 4cqi, 3rem)`.

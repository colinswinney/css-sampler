---
title: abs() and sign()
syntax:
  - { text: rotate, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: calc, kind: function }
  - { text: "(", kind: punctuation }
  - { text: sign, kind: function }
  - { text: "(", kind: punctuation }
  - { text: var(--change), kind: value }
  - { text: ") * ", kind: punctuation }
  - { text: "-90deg", kind: value }
  - { text: ");", kind: punctuation }
webFeature: abs-sign
summary: "Split a value into its size and its direction. `abs()` drops the minus sign, so -30 becomes 30. `sign()` keeps only the direction, as `-1`, `0` or `1`. Together they measure distances on either side of a point, and pick a side without a media query or a script."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/abs
supports: "(width: abs(-1px)) and (width: calc(sign(-1px) * 1px))"
tags: [css, math]
names: ["abs()", "sign()"]
audiences: [engineering]
demos:
  - slug: basics
    title: Size and direction
    kind: basics
    description: "The arrow starts at 0 and ends at the value. `abs()` sets its length, so -30 and 30 make the same arrow. `sign()` sets its direction: `-1` flips it to the left, `1` keeps it on the right, and `0` hides it. Drag the value across 0."
    fallback: "The triangle still moves, but the arrow is hidden and the `abs()` and `sign()` results show a dash. Chrome and Edge before 138 show this. Firefox has had both functions since 118, and Safari since 15.4."
    height: 277
    controls:
      - { type: range, prop: --value, label: Value, min: -50, max: 50, value: -30 }
  - slug: use-case
    title: Change badges
    kind: use-case
    description: "Each badge reads one number: the change since last week. `sign()` turns the arrow up or down and picks green or red. `abs()` gives the size of the change without its minus sign, and drops the color to gray when nothing changed. `sign()` also picks the word. The HTML holds all three words, and a short script shows the one that matches. Change the visitor numbers."
    fallback: "The badges are gray, the arrows point sideways, and each one shows the raw change, such as -4%."
    height: 184
    controls:
      - { type: range, prop: --change, label: Visitors change, min: -20, max: 20, value: 12 }
  - slug: dock
    title: Dock
    kind: creative
    description: "Each app works out its distance from the focus point with `abs(sibling-index() - var(--focus))`. The distance is the same on both sides, so the dock grows evenly around the focus. Apps past the reach stay at their normal size. Slide the focus along the dock, then change the reach."
    fallback: "Every app keeps the same size. Firefox 118 to 153 and Safari 15.4 to 26.1 have `abs()` but not `sibling-index()`, so they show this too."
    height: 189
    controls:
      - { type: range, prop: --focus, label: Focus point, min: 1, max: 7, step: 0.1, value: 3.4 }
      - { type: range, prop: --reach, label: Reach, min: 1, max: 4, step: 0.5, value: 2 }
  - slug: geese
    title: Geese in a V
    kind: creative
    description: "Each goose trails behind the leader by `abs()` of its distance in the line. Geese on both sides of the leader trail by the same amount, so they form a V. `sign()` tells the two wings apart and tilts each one toward the tip. The leader is the only goose where `sign()` is `0`, so it turns pink. Pick a new leader, then spread the wings."
    fallback: "The geese fly in a straight line, one above the other, all in the same color. Firefox 118 to 153 and Safari 15.4 to 26.1 have `abs()` and `sign()` but not `sibling-index()`, so they show this too."
    height: 351
    controls:
      - { type: range, prop: --lead, label: Lead goose, min: 1, max: 9, value: 5 }
      - { type: range, prop: --spread, label: Wing spread, min: 0, max: 2.5, step: 0.25, value: 1.5 }
  - slug: balance
    title: Balance scale
    kind: creative
    description: "A balance tips all the way to the heavier side, whether the difference is 1kg or 9kg. That is `sign()`: the beam turns by `sign(right - left)` times 12 degrees. `abs()` gives the size of the difference for the sentence under the scale. Add weight to either pan."
    fallback: "The beam stays level, and the sentence under the scale shows a dash. Each pan still shows its weight."
    height: 308
    controls:
      - { type: range, prop: --left, label: Left pan, min: 0, max: 9, value: 3 }
      - { type: range, prop: --right, label: Right pan, min: 0, max: 9, value: 7 }
related: [progress-function, round-mod-rem, exp-functions, trig-functions, min-max-clamp, sibling-count]
further:
  - { title: "MDN: sign()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sign" }
  - { title: "CSS Values and Units Level 4: sign-related functions", url: "https://drafts.csswg.org/css-values-4/#sign-funcs" }
---

`abs()` and `sign()` each take one value. It can be a number, a length, an angle, a time or a percentage.

- `abs(-30px)` is `30px`. It keeps the type and drops the minus sign.
- `sign(-30px)` is `-1`. It returns a plain number: `-1` below zero, `0` at zero, and `1` above.

```css
.arrow {
  inline-size: calc(abs(var(--value)) * 1%);
  scale: sign(var(--value)) 1;
}
```

### Distance on either side

`abs(a - b)` is the distance between two values, whichever one is bigger. Items around a focus point can use it to grow, fade or move by how far away they are. The dock and the geese work out each item's place with `sibling-index()`, then take `abs()` of its distance from the focus.

Before `abs()`, the usual trick was `max(x, -1 * x)`. It still works, but `abs(x)` says what it means.

### Pick a side

`sign()` is a switch with three positions. Multiply it by an angle to turn something one way or the other. Multiply it by a hue shift to pick between two colors. Wrap it in `abs()` to get `1` for any change and `0` for none. The change badges use that to drop the color to gray.

`1 - abs(sign(x))` is `1` only when `x` is exactly 0. The geese use it to color the one goose that leads.

### Pick a word

`sign()` always returns `-1`, `0` or `1`, so it can choose between three words. CSS can't write a word into the page, and text in `content` can't be selected or found with find in page. So the change badges keep all three words in the HTML, hidden. A short script reads the result and shows the matching word:

```css
@property --trend {
  syntax: "<integer>";
  inherits: true;
  initial-value: 1;
}

.badge { --trend: calc(sign(var(--change)) + 1); }
```

```js
const trend = getComputedStyle(badge).getPropertyValue('--trend').trim();
for (const word of badge.querySelectorAll('.word')) {
  word.hidden = word.dataset.trend !== trend;
}
```

`@property` makes the browser work out `--trend` to a plain integer. Without it, the script reads the formula as text. The `+ 1` makes the results `0`, `1` and `2`, to match each word's `data-trend`.

A style query such as `@container style(--trend: 2)` can show a word without a script. Firefox before 151 and Safari before 18 don't support style queries on custom properties, though they have had `sign()` for years. A script keeps the words working there.

The words are real text, so screen readers read them and people can select them. The color is not the only carrier of the meaning.

### Plan for other browsers

Every current browser supports `abs()` and `sign()`. Firefox and Safari have had them for years, and Chrome added them in version 138. An older browser drops the whole declaration, so write a plain value first. A plain fallback line does not protect a declaration that uses `var()`, because any declaration with `var()` parses. Put those inside `@supports (width: abs(-1px))`.

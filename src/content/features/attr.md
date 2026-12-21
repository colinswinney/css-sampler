---
title: attr()
syntax:
  - { text: width, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: attr, kind: function }
  - { text: "(", kind: punctuation }
  - { text: data-size, kind: value }
  - { text: " ", kind: punctuation }
  - { text: type, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "<length>", kind: value }
  - { text: "), ", kind: punctuation }
  - { text: 4rem, kind: value }
  - { text: ");", kind: punctuation }
webFeature: attr
summary: Read an HTML attribute in any CSS property, as a length, color, angle, number or other type. Before, `attr()` only worked as a string in `content`. Now the HTML can carry the data, and one CSS rule turns it into sizes, colors and positions. A fallback value covers a missing or broken attribute.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr
supports: "(width: attr(x type(<length>), 0px))"
tags: [css, custom-properties]
names: ["attr()"]
audiences: [engineering]
demos:
  - slug: basics
    title: Three types from three attributes
    kind: basics
    description: "Each tile reads three attributes. `type(<length>)` sets its size, `type(<color>)` its color and `type(<angle>)` its turn. The third tile's color is banana, which is not a color, so it gets the fallback. The last tile has no attributes, so every value is a fallback. Pick the fallback color, and scale every tile."
    fallback: "All four tiles are the same size, stand upright and take the fallback color. Both controls still work. Chrome and Edge before 133 and Firefox before 155 show this. web-features lists no Safari version with typed `attr()`."
    height: 448
    controls:
      - { type: color, prop: --fallback, label: Fallback color, value: "#3b7bdc" }
      - { type: range, prop: --scale, label: Scale, min: 0.5, max: 1.5, step: 0.1, value: 1 }
  - slug: use-case
    title: Project timeline
    kind: use-case
    description: "Each bar reads its start week, length and color from the HTML. `data-start` counts from the kickoff week. One rule places every bar with `grid-column: calc(var(--kickoff) + attr(data-start type(<integer>)) - 1) / span attr(data-weeks type(<integer>))`. Without typed `attr()`, you would need a class or an inline style for each week. Move the kickoff week, and every bar moves with it."
    fallback: "The bars don't show, so the kickoff control does nothing. Each task still names its plan weeks in its text, and the highlight for this week still moves."
    height: 429
    controls:
      - { type: range, prop: --kickoff, label: Kickoff week, min: 1, max: 5, value: 1 }
      - { type: range, prop: --today, label: This week, min: 1, max: 12, value: 3 }
  - slug: world-clocks
    title: World clocks
    kind: creative
    description: "Each clock reads its offset from UTC with `attr(data-offset type(<number>))`. Mumbai's offset is 5.5, so a number type works where a whole hour would not. `mod()` wraps each local hour into 0 to 24. The same value turns the hands and darkens the face between 18:00 and 06:00. Registered integer properties round it to hours and minutes, and a short script copies them into each output. Move UTC through the day."
    fallback: "The hands point at 12, every face stays light and the script hides the times. Each clock still names its city and offset. Chrome and Edge before 133 and Firefox before 155 show this. web-features lists no Safari version with typed `attr()`. Chrome and Edge 133 to 137 have typed `attr()` but not `abs()`, which arrived in 138. There the hands and times work, but the faces never darken."
    height: 259
    controls:
      - { type: range, prop: --utc, label: UTC hour, min: 0, max: 23.75, step: 0.25, value: 13.5 }
  - slug: night-sky
    title: Night sky
    kind: creative
    description: "Each star in Orion carries its place and its brightness as data attributes. `attr(data-x %)` reads a plain number as a percentage, so the attribute stays short. A star shows only when its magnitude is below the limit, and a bigger magnitude means a fainter star. Turn off the city lights and watch the faint stars come out."
    fallback: "The sky is empty. The control still darkens or lights up the sky."
    height: 356
    controls:
      - { type: range, prop: --limit, label: Faintest star you can see, min: 1, max: 6, step: 0.5, value: 3 }
  - slug: paint-chips
    title: Paint chips
    kind: creative
    description: "Each card reads one base color from `data-paint`. The attribute takes any CSS color format: hex, `oklch()`, `hsl()` or a name. The card stores it in a custom property, and `color-mix()` makes four more shades from it. Change the step between shades, and mix toward black, white or gray."
    fallback: "Every card shows the same gray shades. Both controls still work."
    height: 282
    controls:
      - { type: range, prop: --step, label: Step, min: 0, max: 20, value: 12, unit: "%" }
      - { type: select, prop: --toward, label: Mix toward, options: [black, white, gray], value: black }
related: [attr-contents, custom-properties, if, container-style-queries, color-mix, grid]
further:
  - { title: "MDN: attr()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr" }
  - { title: "CSS Values and Units Level 5: attr()", url: "https://drafts.csswg.org/css-values-5/#attr-notation" }
  - { title: "Chrome for Developers: CSS attr() gets an upgrade", url: "https://developer.chrome.com/blog/advanced-attr" }
---

`attr()` used to work in one place only: the `content` property, as a string. Typed `attr()` works in any property. Add `type()` to say how the browser should read the attribute:

```css
.tile {
  inline-size: attr(data-size type(<length>), 4rem);
  background: attr(data-tint type(<color>), gray);
  rotate: attr(data-turn type(<angle>), 0deg);
}
```

```html
<div class="tile" data-size="5rem" data-tint="#d6246e" data-turn="15deg"></div>
```

### Pick a type

`type()` takes a CSS type, such as `<length>`, `<color>`, `<number>`, `<integer>`, `<angle>`, `<time>` or `<custom-ident>`. It also takes a list, such as `type(<length> | <percentage>)`.

For a plain number in the attribute, you can name a unit instead. `attr(data-x %)` reads `data-x="40"` as `40%`. `attr(data-w px)` reads `data-w="80"` as `80px`. The night sky demo places its stars this way.

### Fallbacks

The value after the comma is the fallback. The browser uses it when the attribute is missing, or when its text does not parse as the type. In the basics demo, `data-tint="banana"` is not a color, so that tile takes the fallback.

Without a fallback, a missing attribute makes the whole declaration invalid. The property then acts as if you had set it to `unset`.

### Store it once, use it often

Put the result in a custom property, and child elements can use it with `var()`:

```css
.card {
  --paint: attr(data-paint type(<color>), gray);
}
.chips li {
  background: color-mix(in oklch, var(--paint), black 12%);
}
```

The card resolves the attribute, so its chips get a real color, not the text `attr(...)`.

### Not for URLs

`attr()` can't make a `url()`. The browser blocks this, so that an attribute can't load a file that the stylesheet author did not choose.

### Plan for other browsers

Chrome 133 and Firefox 155 support typed `attr()`. web-features lists no Safari version yet. A browser without it drops the whole declaration, so write a plain value first:

```css
.tile {
  rotate: 0deg;
  rotate: attr(data-turn type(<angle>), 0deg);
}
```

That only works when the declaration has no `var()`. Any declaration with `var()` parses, so the browser drops the plain line, then finds the value invalid later. Put those declarations inside `@supports (width: attr(x type(<length>), 0px))`, as every demo here does.

Older browsers still support `attr()` as a string in `content`. That part has worked everywhere for many years.

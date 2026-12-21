---
title: color-mix() with three or more colors
syntax:
  - { text: color-mix, kind: function }
  - { text: "(", kind: punctuation }
  - { text: in oklab, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: red, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: yellow, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: blue, kind: value }
  - { text: ")", kind: punctuation }
webFeature: color-mix-variadic
summary: "`color-mix()` now takes as many colors as you like, each with its own share. Mix a background, a brand color and the text color in one function, or average a whole palette, without nesting one `color-mix()` inside another."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix
supports: "(color: color-mix(in oklab, red, blue, lime))"
tags: [css, color]
names: ["color-mix()"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: Three paints, one mix
    kind: basics
    description: "One `color-mix()` mixes all three paints, each with the share you set. When the shares add up to more than 100%, the browser scales them down to fit. When they add up to less, the rest becomes transparent, and the checkerboard under the mix shows through. Try 20% of each."
    fallback: "The three paints show, but the mix shows only gray hatching. Chrome and Edge show this, because they mix only two colors at a time. Firefox 150 and Safari 27 support three or more."
    height: 345
    controls:
      - { type: range, prop: --red, label: Red share, min: 0, max: 100, step: 5, value: 50 }
      - { type: range, prop: --yellow, label: Yellow share, min: 0, max: 100, step: 5, value: 30 }
      - { type: range, prop: --blue, label: Blue share, min: 0, max: 100, step: 5, value: 20 }
  - slug: use-case
    title: Surfaces from three colors
    kind: use-case
    description: "Each surface mixes the background, the brand color and a touch of the text color. The borders mix the same three colors in other shares. The text color gives the borders their contrast, and the brand color gives everything its tint. Pick a brand color and a tint. The text keeps 7:1 and the borders 3:1 in both themes."
    fallback: "The surfaces mix only the background and the brand color, and the borders mix the text and the brand color. Chrome and Edge show this. It looks almost the same, with two-color mixes in place of three-color ones."
    height: 446
    controls:
      - { type: color, prop: --brand, label: Brand color, value: "#6b4ce6" }
      - { type: range, prop: --tint, label: Brand tint, min: 0, max: 10, value: 6 }
  - slug: triangle
    title: Color triangle
    kind: creative
    description: "Every dot is one `color-mix()` of the same three corners, in shares that add up to 100%. The dots near a corner take most of that corner's color, and the middle dot takes a third of each. The color space changes the middle. `srgb` goes dark and muddy, and `srgb-linear` goes light and pale. `oklch` stays vivid, but its hues swing around the wheel."
    fallback: "Only the three corner dots have color. The other dots are empty rings, and the color space select does nothing. Chrome and Edge show this."
    height: 439
    controls:
      - { type: select, prop: --space, label: Color space, options: [oklab, oklch, srgb, srgb-linear], value: oklab }
      - { type: color, prop: --top, label: Top corner, value: "#ffd000" }
  - slug: four-corners
    title: Four-corner gradient
    kind: creative
    description: "One CSS gradient blends in one direction: across, out from a center, or around it. Here each tile mixes all four corner colors, weighted by how close the tile is to each corner. So the colors blend across and down at the same time, with a different color in every corner."
    fallback: "A two-color diagonal gradient, from the top-left color to the bottom-right color, fills the square. Chrome and Edge show this."
    height: 433
    controls:
      - { type: color, prop: --tl, label: Top left, value: "#ff5a36" }
      - { type: color, prop: --br, label: Bottom right, value: "#2a6fdb" }
  - slug: melting-stripes
    title: Melting stripes
    kind: creative
    description: "Each stripe is one `color-mix()` of seven colors. It keeps its own color, less the Melt amount, and splits the rest equally among all six stripes. At 100%, every stripe is the average of all six, a dusty pinkish brown. The swatch below shows that average, mixed from the six colors at once."
    fallback: "The stripes keep their own colors, Melt does nothing, and the average swatch shows gray hatching. Chrome and Edge show this."
    height: 395
    controls:
      - { type: range, prop: --melt, label: Melt, min: 0, max: 100, step: 5, value: 40, unit: "%" }
related: [color-mix, relative-color, alpha, gradient-interpolation, light-dark]
further:
  - { title: "MDN: color-mix()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix" }
  - { title: "CSS Color Module Level 5: color-mix()", url: "https://drafts.csswg.org/css-color-5/#color-mix" }
  - { title: "CSS Values Level 5: Normalizing mix percentages", url: "https://drafts.csswg.org/css-values-5/#normalize-mix-percentages" }
---

`color-mix()` used to take exactly two colors. Now it takes a list of one or more, each with an optional share:

```css
.swatch {
  background: color-mix(in oklab, red 50%, yellow 30%, blue 20%);
}
```

The color space comes first, as before. It is optional, and it defaults to `oklab`.

### How the shares add up

The browser turns the shares into weights that add up to 100%:

- A color with no share splits whatever is left equally with the other colors that have none. `color-mix(in oklab, red, yellow, blue)` gives each a third.
- Shares that add up to more than 100% are scaled down to fit. `red 60%, blue 60%` is half and half.
- Shares that add up to less than 100% leave a gap. The gap becomes transparency, so `red 10%, blue 10%, lime 10%` mixes to a color with 30% alpha.

Each share must be between 0% and 100%. `calc()` works, which is how the demos turn a plain number into a share: `calc(var(--red) * 1%)`.

### One mix instead of nested mixes

Before, three colors needed two mixes, and the shares were hard to read:

```css
/* A third of each color */
background: color-mix(in oklab, red 33.33%, color-mix(in oklab, yellow, blue));
```

With more colors, it gets worse. The new form says what you mean:

```css
background: color-mix(in oklab, red, yellow, blue);
```

The nested form gives the same result in `oklab`, `srgb` and the other spaces with straight axes. In `oklch` and the other spaces with a hue angle, the order of the mixes changes the hue, so the results can differ.

### Pick the color space

The space matters more with more colors. The triangle demo lets you compare:

- `oklab` is a good default. Mixes stay in range and change lightness evenly.
- `srgb` matches older tools, but the middle of a mix often looks dark and muddy.
- `srgb-linear` mixes light the way it adds up in the real world, so mixes look brighter.
- `oklch` keeps colors vivid, but the hue swings around the wheel. Avoid it when one of the colors is a gray, white or black.

### Plan for other browsers

Firefox 150 and Safari 27 support three or more colors. Chrome and Edge support `color-mix()` with two colors only, and they drop a declaration with three. Put a two-color mix or a fixed color first, and the variadic one inside `@supports`:

```css
.card {
  background: color-mix(in oklab, var(--bg), var(--brand) 8%);
}

@supports (color: color-mix(in oklab, red, blue, lime)) {
  .card {
    background: color-mix(in oklab, var(--bg), var(--brand) 8%, var(--fg) 2%);
  }
}
```

The `@supports` block matters here. A declaration with `var()` always parses, so a browser that can't mix three colors would drop the two-color line, then find the three-color value invalid. The background would then turn transparent.

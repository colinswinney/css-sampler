---
title: "background-clip: border-area"
syntax:
  - { text: background-clip, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: border-area, kind: value }
  - { text: ";", kind: punctuation }
summary: Paint a background only where the border is drawn. Give the border a transparent color, and a gradient or pattern shows through it. Dashes, dots and rounded corners all keep their form, and the inside of the box stays transparent.
webFeature: background-clip-border-area
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-clip
supports: "(background-clip: border-area)"
tags: [css, borders, backgrounds]
names: ["background-clip: border-area"]
audiences: [design]
demos:
  - slug: basics
    title: Only under the border
    kind: basics
    description: "The box has a transparent border and a gradient background. `background-clip` decides where the background shows. `border-box` fills the whole box, `padding-box` stops inside the border, and `border-area` paints only the border's lines. Change the border width to make the gradient border thicker."
    fallback: The box has a plain purple border and no gradient. The select does nothing, and the border width still works.
    height: 228
    controls:
      - { type: select, prop: --clip, label: background-clip, options: [border-area, border-box, padding-box], value: border-area }
      - { type: range, prop: --width, label: Border width, min: 2, max: 30, value: 14, unit: px }
  - slug: use-case
    title: Gradient outline buttons
    kind: use-case
    description: "The buttons have a gradient border and no fill, so the hero's own gradient shows through. The old way put a gradient behind the whole button, then painted a solid fill on top. That fill had to match the background behind the button. Pick the two gradient colors."
    fallback: The buttons have a plain border in the first color. The second color does nothing.
    height: 229
    controls:
      - { type: color, prop: --from, label: Gradient start, value: "#e0457b" }
      - { type: color, prop: --to, label: Gradient end, value: "#5b7cfa" }
  - slug: candy
    title: Candy stripe card
    kind: creative
    description: "Two background layers: a repeating stripe gradient clipped to `border-area`, and a plain fill clipped to `padding-box`. So the stripes only show in the border. Change the stripe width and angle."
    fallback: The card has a plain red border. The controls do nothing.
    height: 197
    controls:
      - { type: range, prop: --stripe, label: Stripe width, min: 4, max: 20, value: 10, unit: px }
      - { type: range, prop: --angle, label: Stripe angle, min: 0, max: 180, step: 15, value: 45, unit: deg }
  - slug: dashes
    title: Rainbow dashes
    kind: creative
    description: "A conic gradient sits behind a transparent dashed border. `border-area` clips it to the dashes, so each dash gets its own colors, and the gaps stay empty. The gradient turns slowly. Try `dotted` and `double` too. Chrome draws round dots, and Safari draws square ones."
    fallback: The border is a plain gray line in the chosen style, with no colors.
    height: 288
    loops: true
    controls:
      - { type: select, prop: --style, label: border-style, options: [dashed, dotted, double, solid], value: dashed }
      - { type: range, prop: --width, label: Border width, min: 4, max: 20, value: 10, unit: px }
  - slug: progress
    title: Progress border
    kind: creative
    description: "A conic gradient with a hard stop fills part of a circle. Clipped to the round border, it fills the ring from the top, clockwise. The number in the middle comes from the same custom property. A short script copies it into an `<output>` element, so the number is real text."
    fallback: The ring is plain gray, so only the number shows the progress.
    height: 228
    controls:
      - { type: range, prop: --done, label: Uploaded, min: 0, max: 100, value: 64, unit: "" }
related: [background-clip, background-clip-text, border-image, gradients, conic-gradients, border-shape]
further:
  - { title: "WebKit: Safari 18.2 brings background-clip: border-area", url: "https://webkit.org/blog/16301/webkit-features-in-safari-18-2/" }
  - { title: "CSS Backgrounds Level 4: background-clip", url: "https://drafts.csswg.org/css-backgrounds-4/#background-clip" }
  - { title: "MDN: background-clip", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-clip" }
---

`background-clip: border-area` paints the background only where the border is drawn. Make the border transparent, and the background shows through its lines.

```css
.card {
  border: 4px solid transparent;
  background: linear-gradient(90deg, deeppink, slateblue) border-area;
}
```

### How it differs from border-box

`border-box` paints the background across the whole box, up to the outer edge of the border. `border-area` paints only the border's own lines. So:

- The inside of the box stays empty. Whatever sits behind the box shows through.
- Dashes, dots and double lines keep their gaps.
- Rounded corners follow `border-radius`, and `corner-shape` too where a browser has it.

The border must have a width and a style, and its color should be transparent. With a solid color, the border hides the background, because the border is painted on top.

### The old way

Before `border-area`, a gradient border needed two backgrounds. A gradient filled the whole box, and a solid fill covered everything inside the border:

```css
.card {
  border: 4px solid transparent;
  background:
    linear-gradient(white) padding-box,
    linear-gradient(90deg, deeppink, slateblue) border-box;
}
```

This works in every browser, but the inside must be one solid color. On a photo or a gradient, the fill shows as a box. `border-image` can draw a gradient border too, but it drops `border-radius`.

### Layers and the shorthand

Each background layer has its own clip. In the `background` shorthand, one box keyword after the image, such as `padding-box`, sets both `background-origin` and `background-clip`. With `border-area`, the clip is `border-area` and the origin is `border-box`. So the image starts at the outer edge of the border:

```css
background:
  repeating-linear-gradient(45deg, red 0 10px, white 0 20px) border-area,
  white padding-box;
```

### Plan for other browsers

Chrome 150 and Safari 18.2 support `border-area`. Firefox 159 doesn't. A browser without it drops the whole declaration, including the whole `background` shorthand. So write a plain border first, and change it inside `@supports`:

```css
.button {
  border: 3px solid deeppink;
}

@supports (background-clip: border-area) {
  .button {
    border-color: transparent;
    background: linear-gradient(90deg, deeppink, slateblue) border-area;
  }
}
```

Without the `@supports` block, Firefox would drop the `background` declaration but keep `border-color: transparent`. The button would then have no visible border at all.

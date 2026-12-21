---
title: light-dark()
syntax:
  - { text: light-dark, kind: function }
  - { text: "(", kind: punctuation }
  - { text: white, kind: value }
  - { text: ", ", kind: punctuation }
  - { text: black, kind: value }
  - { text: ")", kind: punctuation }
webFeature: light-dark
summary: "Write each color once with its light and dark values. The `color-scheme` of each element picks which one shows."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark
supports: "(color: light-dark(white, black))"
tags: [css, color, theming]
names: ["light-dark()"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: One rule, three themes
    kind: basics
    description: "All three cards share the same CSS. Two of them set their own `color-scheme`. Switch the demo theme and watch only the first card change. Pick the two background colors to see which card uses which."
    fallback: "The browser drops every `light-dark()` line, so the cards lose their background and border. To avoid that, set a plain `color` on the line before each `light-dark()` value, as the page background in this demo does."
    height: 340
    controls:
      - { type: color, prop: --card-light, label: Light background, value: "#ffffff" }
      - { type: color, prop: --card-dark, label: Dark background, value: "#2d2e36" }
  - slug: use-case
    title: Theme tokens for a settings panel
    kind: use-case
    description: "A handful of `light-dark()` tokens style the whole panel. Pick a brand color for each theme. `contrast-color()` keeps the button text readable, and `color-scheme` themes the native checkbox, slider and select."
    fallback: "Every token is a `light-dark()` value, so the panel shows the browser's default colors and loses its border. The form still works."
    height: 620
    controls:
      - { type: color, prop: --brand-light, label: Brand in light theme, value: "#4338ca" }
      - { type: color, prop: --brand-dark, label: Brand in dark theme, value: "#a5b4fc" }
  - slug: day-night
    title: Day and night
    kind: creative
    description: "A small landscape where every color is a `light-dark()` pair. Switch the theme to move from day to night. Pick the sky color for each theme, and set how long the colors take to change."
    fallback: "Every color in the scene is a `light-dark()` value, so the scene shows as an empty box above the caption."
    height: 460
    controls:
      - { type: color, prop: --day-sky, label: Day sky, value: "#7cc8ff" }
      - { type: color, prop: --night-sky, label: Night sky, value: "#0d1238" }
      - { type: range, prop: --fade, label: Change duration, min: 0, max: 4, step: 0.1, value: 1.2, unit: s }
  - slug: hidden-message
    title: Hidden message
    kind: creative
    description: "Two words share one spot, and `light-dark()` makes one of them transparent. A transparent word is still read aloud, so the same theme signal also sets `visibility`, which hides the word from screen readers too. Pick the color of each word."
    fallback: "Without `light-dark()` both words lose their color and take the page's text color, but only one is visible at a time."
    height: 440
    controls:
      - { type: color, prop: --morning, label: Morning text, value: "#1d1e24" }
      - { type: color, prop: --night, label: Night text, value: "#ffd76a" }
  - slug: op-art
    title: Op art from one rule
    kind: creative
    description: "Eight nested rings share one CSS rule and alternate `color-scheme`, so `light-dark()` flips each one. Two registered color properties resolve `light-dark()` on `:root`, so the page theme picks the palette. Switch the theme, then pick the colors and drag the sliders."
    fallback: The rings lose their colors, so only the text in the middle shows.
    height: 480
    controls:
      - { type: color, prop: --light-ink, label: Light theme ink, value: "#2b1f6b" }
      - { type: color, prop: --dark-gold, label: Dark theme gold, value: "#ffd23f" }
      - { type: range, prop: --gap, label: Gap, min: 4, max: 24, value: 14, unit: px }
      - { type: range, prop: --twist, label: Twist, min: 0, max: 15, value: 4, unit: deg }
related: [color-scheme, prefers-color-scheme, contrast-color, color-mix]
further:
  - { title: "CSS Color Module Level 5: light-dark()", url: "https://drafts.csswg.org/css-color-5/#light-dark" }
  - { title: "MDN: color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme" }
---

`light-dark()` takes two colors. The first shows when the element uses a light color scheme. The second shows when it uses a dark one.

```css
:root {
  color-scheme: light dark;
  --surface: light-dark(#ffffff, #2d2e36);
}
```

The function needs `color-scheme` to work. `color-scheme: light dark` on `:root` tells the browser the page supports both themes and follows the user's system setting. The browser then also themes scrollbars and form controls to match.

### Themes for one part of the page

`color-scheme` is inherited, so you can set it on any element. A code block or a hero can stay dark while the rest of the page follows the user. The `light-dark()` colors inside that element follow its scheme, not the page's.

### Adding a theme switch

Keep `color-scheme: light dark` on `:root`. A switch can then change a `<meta name="color-scheme">` tag, and CSS maps that tag back to the property. This site's own theme button works this way.

### Plan for other browsers

`light-dark()` is Baseline widely available. For older browsers, set each token to its light value first. Then override it inside `@media (prefers-color-scheme: dark)`. Browsers that support `light-dark()` can skip that step.

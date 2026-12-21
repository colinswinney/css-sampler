---
title: light-dark() images
syntax:
  - { text: background-image, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: light-dark, kind: function }
  - { text: "(", kind: punctuation }
  - { text: url(day.svg), kind: value }
  - { text: ", ", kind: punctuation }
  - { text: url(night.svg), kind: value }
  - { text: ")", kind: punctuation }
webFeature: light-dark-image
summary: "`light-dark()` now picks between two images as well as two colors. Give it a light and a dark `url()` or gradient, and each element shows the one that matches its own `color-scheme`."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark
supports: '(background-image: light-dark(url("a.svg"), url("b.svg")))'
tags: [css, color, theming, images]
names: ["light-dark()"]
audiences: [design, engineering]
demos:
  - slug: basics
    title: Day and night
    kind: basics
    description: "Both scenes share one `background-image` rule. Each layer is its own `light-dark()`, because one `light-dark()` picks between two single images. The first scene follows the demo theme. The second has its own `color-scheme`, from the select. Try `inherit` to make it follow the theme too."
    fallback: "Both scenes show the day, in both themes and with every select value. The caption bars still turn dark with their scene's `color-scheme`, because `light-dark()` colors work in these browsers. This is what Chrome and Edge before 150, Firefox before 150 and Safari before 27 show."
    height: 256
    controls:
      - { type: select, prop: --scheme, label: color-scheme, options: [dark, light, inherit], value: dark }
  - slug: use-case
    title: Logos for each theme
    kind: use-case
    description: "Each logo is an `img` whose `src` is the version for light backgrounds. CSS sets `content: light-dark()` on it with both versions, so the logo matches the strip, and its `alt` text stays. Change the strip's `color-scheme`. A `picture` element with a `prefers-color-scheme` source can't do this, because it follows the page, not the strip."
    fallback: "The strip stays white, with the dark logos from the HTML, in both themes. The select changes nothing. The strip turns dark only inside an `@supports` check, so the dark logos never land on a dark strip."
    height: 237
    controls:
      - { type: select, prop: --scheme, label: color-scheme, options: [dark, light, inherit], value: dark }
  - slug: window
    title: A window on the night
    kind: creative
    description: "The room follows the theme, and the window has its own `color-scheme`. Seven background layers draw the view. The panes are plain gradients, and the five layers behind them each use `light-dark()`: the shadow that makes the crescent, the sun or the moon, the hill, the stars and the sky. Pick a night sky color. It shows while the window is dark."
    fallback: "The window always shows the day, so neither control changes anything. The room still follows the theme."
    height: 361
    controls:
      - { type: select, prop: --outside, label: color-scheme, options: [dark, light, inherit], value: dark }
      - { type: color, prop: --night, label: Night sky, value: "#1b2a5c" }
  - slug: packing-list
    title: Packing list
    kind: creative
    description: "`list-style-image: light-dark()` gives each item a dark marker in light mode and a bright one in dark mode, so it always stands out. Pick a pair of markers. The rule sits on each `li`, not the list. The property is inherited, and `light-dark()` resolves where it is set, so a rule on the list would pick for the list's `color-scheme`."
    fallback: "The items keep the default discs, which take the text color in both themes. The Markers select changes nothing. The image markers are inside an `@supports` check, so a dark marker never sits on a dark card."
    height: 292
    controls:
      - { type: select, prop: --pair, label: Markers, options: [ticks, stars, hearts], value: ticks }
  - slug: picture-frame
    title: Picture frame
    kind: creative
    description: "The frame is a background layer that shows under a transparent border. A custom property holds its `light-dark()` value. Custom properties keep `light-dark()` as written, so the frame still picks for its own `color-scheme`. In dark mode, gold turns to neon and oak turns to birch. Change the frame and its width."
    fallback: "The frame is gold or oak in both themes, because the dark versions need `light-dark()` images. The width still works. The Frame select works where container style queries do."
    height: 262
    controls:
      - { type: select, prop: --frame, label: Frame, options: [{ value: gold, label: "gold or neon" }, { value: wood, label: "oak or birch" }], value: gold }
      - { type: range, prop: --width, label: Frame width, min: 12, max: 40, step: 4, value: 24, unit: px }
related: [light-dark, color-scheme, prefers-color-scheme, image-set, gradients, container-style-queries]
further:
  - { title: "CSS Color Module Level 5: light-dark()", url: "https://drafts.csswg.org/css-color-5/#light-dark" }
  - { title: "MDN: color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme" }
---

`light-dark()` used to take only colors. Now it also takes two images:

```css
.hero {
  background-image: light-dark(url(day.svg), url(night.svg));
}
```

The element shows the first image when its used color scheme is light and the second when it is dark. The used scheme comes from `color-scheme` on the element or its nearest ancestor that sets it, or from the user's setting.

Both values must be images. A `url()`, a gradient or `image-set()` all work. You can't mix an image with a color, so wrap a plain color in a one-stop gradient, such as `linear-gradient(navy)`.

### Where it works

Any property that takes an image takes `light-dark()`, such as `background-image`, `border-image-source`, `mask-image`, `list-style-image` and `content`. Chrome 159, Firefox 159 and Playwright's WebKit 27.2 build parse all five. The demos on this page show `background-image`, `content` and `list-style-image` painting in all three.

### One image per light-dark()

Each `light-dark()` returns one image. A background with several layers needs one `light-dark()` per layer. If only some layers change, write the others as plain images. The window demo mixes both kinds.

### Inherited properties

`light-dark()` resolves to one image where the declaration sits. `list-style-image` is inherited, so a child with a different `color-scheme` still gets the parent's choice. Set the rule on the element whose scheme should decide. A custom property is different. It keeps the `light-dark()` text as written, so each element that uses it resolves it again.

### Plan for other browsers

Chrome, Edge and Firefox 150 and Safari 27 support `light-dark()` images. Older versions drop the whole declaration. Write a plain image on the line before, and those browsers keep it:

```css
.hero {
  background-image: url(day.svg);
  background-image: light-dark(url(day.svg), url(night.svg));
}
```

Those versions do support `light-dark()` colors. So a fallback image can end up on a dark background that a `light-dark()` color made. Where that would hurt contrast, put the dark styles inside `@supports (background-image: light-dark(url("a.svg"), url("b.svg")))`, as the logo and packing list demos do.

To follow the user's setting in older browsers too, `image-set()` with a `type()` switch can pick an image from a `prefers-color-scheme` query. That switch follows the page, not the `color-scheme` of one element.

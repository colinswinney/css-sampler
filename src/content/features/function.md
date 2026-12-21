---
title: "@function"
syntax:
  - { text: "@function", kind: property }
  - { text: " ", kind: punctuation }
  - { text: "--step", kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--n <number>", kind: value }
  - { text: ")", kind: punctuation }
webFeature: function
summary: "Write your own CSS functions. An `@function` rule takes arguments and returns a value through its `result` descriptor. Then you call it like any built-in function, such as `--step(3)`, wherever that value fits. Repeated math lives in one place, under one name."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function
supports: "(color: --x())"
tags: [css, custom-properties, math]
names: ["@function"]
audiences: [engineering]
demos:
  - slug: basics
    title: Type scale
    kind: basics
    description: "One function, `--step()`, turns a step number into a font size: the base size times the ratio to the power of the step. Each line calls it with its own step. The function reads `--ratio` and `--base` from the element that calls it, so changing them on `:root` changes every size at once. Change the ratio and the base size."
    fallback: "Each line uses a plain font size worked out by hand for a ratio of 1.25, so the scale looks the same at first. The two controls do nothing. Firefox shows this, and so does Safari up to 27.2. The Safari 27.3 beta adds `@function`."
    height: 312
    controls:
      - { type: range, prop: --ratio, label: Ratio, min: 1.05, max: 1.4, step: 0.01, value: 1.25 }
      - { type: select, prop: --base, label: Base size, options: [0.875rem, 1rem, 1.125rem], value: 1rem }
  - slug: use-case
    title: Elevation
    kind: use-case
    description: "A design system often gives every surface a level, and each level its own shadow. `--elevation()` builds two shadow layers from the level, and `--surface()` lightens the surface in dark mode. Each card only names its level. Move the light, or make the shadows stronger, and every level follows."
    fallback: "Every card has the same small shadow and the same surface, so the levels look alike. The labels still name each level, and the controls do nothing."
    height: 252
    controls:
      - { type: range, prop: --light, label: Light offset, min: -3, max: 3, step: 0.5, value: 0 }
      - { type: range, prop: --strength, label: Shadow strength, min: 0.5, max: 2.5, step: 0.25, value: 1 }
  - slug: patterns
    title: Pattern swatches
    kind: creative
    description: "Four functions each return a pattern as background layers: stripes, dots, checks and a grid. Each one takes an ink color, a paper color and a tile size. The last two swatches call the same functions again with a second color pair and a bigger tile. Change the tile size and the hue."
    fallback: "Each swatch is a flat tint with no pattern. The hue control still changes the tint, and the names still show under each swatch."
    height: 416
    controls:
      - { type: range, prop: --tile, label: Tile size, min: 8, max: 40, value: 16, unit: px }
      - { type: range, prop: --hue, label: Hue, min: 0, max: 360, value: 200 }
  - slug: easing
    title: Easing curves
    kind: creative
    description: "Each dot calls an easing function with its own time, from 0 to 1. `--ease-in()` and `--ease-out()` use `pow()`. `--ease-in-out()` calls `--ease-out()` on each half of the curve, with `sign()` and `abs()` to mirror it. A container style query picks which function the dots call. Pick a curve and change its power."
    fallback: "The dots sit on the straight gray line, as a linear curve. The controls do nothing."
    height: 416
    controls:
      - { type: select, prop: --curve, label: Curve, options: [ease-in, ease-out, ease-in-out], value: ease-in-out }
      - { type: range, prop: --power, label: Power, min: 1, max: 5, step: 0.5, value: 3 }
  - slug: harmony
    title: Color harmonies
    kind: creative
    description: "`--rotate-hue()` takes a color and a number of degrees, and returns the color with its hue turned by that much. It uses relative color syntax inside. Each chip calls it with a different turn, so the palette fans out around the hue circle. A step of 30 gives close neighbors, and 90 reaches all the way around. Pick a base color and a step."
    fallback: "Every chip shows the base color. The angle under each chip still changes with the step."
    height: 209
    controls:
      - { type: color, prop: --base, label: Base color, value: "#d6246e" }
      - { type: range, prop: --step, label: Hue step, min: 0, max: 90, step: 5, value: 30 }
related: [custom-properties, registered-custom-properties, if, mixin, progress-function, abs-sign, exp-functions, relative-color, container-style-queries]
further:
  - { title: "Chrome for Developers: New in Chrome 139", url: "https://developer.chrome.com/blog/new-in-chrome-139" }
  - { title: "CSS Functions and Mixins Module", url: "https://drafts.csswg.org/css-mixins-1/" }
  - { title: "Safari 27.3 beta release notes", url: "https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes" }
---

An `@function` rule names a function, lists its parameters and sets what it returns:

```css
@function --step(--n <number>) returns <length> {
  result: calc(1rem * pow(1.25, var(--n)));
}

h2 {
  font-size: --step(3);
}
```

The name and every parameter start with two dashes, like a custom property. Inside the rule, `var(--n)` reads the argument. The `result` descriptor holds the value the call returns.

### Types

A type after a parameter, such as `<number>` or `<color>`, makes the browser check the argument. `returns <length>` checks the result. A call with the wrong type makes the declaration invalid at computed time, like a bad `var()`. Leave the types out, and the function returns its result as plain tokens. The pattern demo does that, because its functions return several background layers.

`type()` allows more than one type, such as `type(<number> | <length>)`.

### Defaults and local variables

A parameter can have a default after a colon, such as `--angle: 45deg`. Callers can then leave it out.

A custom property set inside the function stays local to it. The easing demo sets `--u` this way. The function can also read custom properties from the element that calls it. The type scale reads `--ratio` from `:root`, and the elevation shadows read `--light`.

### Conditions inside

`@media`, `@supports` and `@container` rules can sit inside an `@function`. The last `result` that applies wins, as in the cascade. So put the default first:

```css
@function --columns() {
  result: 1;
  @container (min-width: 30rem) {
    result: 2;
  }
}
```

### Functions call functions

A function can call another one, as `--ease-in-out()` calls `--ease-out()`. A function that calls itself, directly or through another, makes the call invalid.

### Find out if a browser supports it

Newer browsers can test an at-rule with `@supports at-rule(@function)`, but older ones don't know `at-rule()`. A test that works in more browsers checks whether a declaration with a dashed function call parses: `@supports (color: --x())`. The function doesn't need to exist for the test to pass. The demos on this page use that test.

### Plan for other browsers

Chrome and Edge 139 support `@function`. Firefox doesn't yet. Apple lists `@function` as new in the Safari 27.3 beta, so Safari 27.2 and older don't have it.

A browser without `@function` drops the whole declaration that calls one, so write a plain value first:

```css
.card {
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.35);
  box-shadow: --elevation(1);
}
```

A plain fallback line does not protect a call that has `var()` in its arguments. Any declaration with `var()` parses, so the browser drops the line before it. Put those calls inside `@supports (color: --x())`.

If you need the same functions in every browser today, a preprocessor such as Sass can write them out ahead of time.

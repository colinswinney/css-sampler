---
title: container style queries
syntax:
  - { text: "@container", kind: property }
  - { text: " ", kind: punctuation }
  - { text: style, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--tone", kind: property }
  - { text: ": ", kind: punctuation }
  - { text: warning, kind: value }
  - { text: ")", kind: punctuation }
webFeature: container-style-queries
summary: Style an element by the value of a custom property on its parent. Set one flag, and every part of a component picks its own way to react.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_size_and_style_queries
supports: "@container style(--a: 1) or (not (style(--a: 1)))"
tags: [css, custom-properties, components, container-queries, conditionals]
names: ["style()", "@container"]
audiences: [engineering]
demos:
  - slug: basics
    title: One flag, three reactions
    kind: basics
    description: "The notice reads `--tone` from the root. Inside `@container style(--tone: warning)` and `style(--tone: danger)`, the border, the icon shape, the button and the text each change in their own way. Pick a tone."
    fallback: The notice stays in its calm style, whatever tone you pick.
    height: 320
    controls:
      - { type: select, prop: --tone, label: Tone, options: [calm, warning, danger], value: calm }
  - slug: use-case
    title: Density setting
    kind: use-case
    description: "One `--density` value controls the padding, the avatars and the message previews of the whole inbox. The pinned list sets its own value, and its messages follow the nearest one, so it stays spacious. Pick a density."
    fallback: The inbox stays at the comfortable density.
    height: 520
    controls:
      - { type: select, prop: --density, label: Density, options: [compact, comfortable, spacious], value: comfortable }
  - slug: weather
    title: Weather card
    kind: creative
    description: "The card reads `--weather`. The sky, the sun, the cloud, the rain and the text each react to it. Snow turns the raindrops into flakes, and a storm adds lightning. Pick the weather."
    fallback: The card stays sunny, whatever weather you pick.
    height: 440
    loops: true
    controls:
      - { type: select, prop: --weather, label: Weather, options: [sunny, rainy, snowy, stormy], value: sunny }
  - slug: poster
    title: Four poster styles
    kind: creative
    description: "The same poster markup takes four looks from one `--era` value. The title, the background and the decoration each decide how to change. Pick an era."
    fallback: The poster stays in the Swiss style, whatever era you pick.
    height: 480
    controls:
      - { type: select, prop: --era, label: Era, options: [swiss, disco, synthwave, grunge], value: swiss }
  - slug: pet
    title: Pip's moods
    kind: creative
    description: "Pip's eyes, mouth, cheeks and ears each read `--mood` and change shape. The caption changes too, so the mood is also in the text. Pick a mood and a fur color."
    fallback: Pip stays happy, whatever mood you pick. The fur color still changes.
    height: 380
    loops: true
    controls:
      - { type: select, prop: --mood, label: Mood, options: [happy, sleepy, grumpy, surprised], value: happy }
      - { type: color, prop: --fur, label: Fur color, value: "#ffd166" }
related: [container-queries, custom-properties, style-query-range-syntax, if]
further:
  - { title: "CSS Conditional Rules Level 5: style containers", url: "https://drafts.csswg.org/css-conditional-5/#style-container" }
  - { title: "MDN: container style queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_size_and_style_queries" }
---

A style query checks the value of a custom property on an ancestor. Set a flag such as `--tone: warning` on a parent, and write the reactions inside `@container style(--tone: warning)`.

### No container type needed

Size queries need `container-type` on the parent. Style queries don't. Every element is a style container, and the query looks at the nearest ancestor. Custom properties inherit, so a value set on the root reaches every element on the page. A closer ancestor can set a different value for its own part of the page.

A style query cannot style the element that holds the flag. It only styles that element's descendants.

### Why not a class?

A selector such as `.warning .button` ties the button to one class name. With a style query, the notice only sets a value, and each part decides how to react to it. You can add new parts, or new places that set the flag, without changing the other side.

Style queries can only test custom properties in every browser today. Testing normal properties such as `display`, and range syntax such as `style(--size > 3)`, are still experimental.

### Plan for other browsers

Write the default state outside any query, so browsers without support show a complete component. `@supports` cannot detect style queries. To check for them, use a query that is always true where it is supported: `@container style(--a: 1) or (not (style(--a: 1)))`.

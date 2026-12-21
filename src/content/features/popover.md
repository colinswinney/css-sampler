---
title: popover
syntax:
  - { text: "<", kind: punctuation }
  - { text: div, kind: tag }
  - { text: " ", kind: punctuation }
  - { text: popover, kind: attribute }
  - { text: ">", kind: punctuation }
webFeature: popover
summary: Menus, drawers and overlays that open from a button with no JavaScript. The browser handles the top layer, Esc and clicks outside.
mdn: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
supports: "selector(:popover-open)"
tags: [html, overlays, accessibility]
names: ["popover", "popovertarget"]
audiences: [ux]
demos:
  - slug: basics
    title: Auto and manual popovers
    kind: basics
    description: "An `auto` popover needs no script. It closes when you press Esc or click outside it. A `manual` popover stays open until a button closes it. Its close button sits inside the popover, so a few lines of script move focus back to the opener."
    fallback: "Older browsers ignore the `popover` attribute, so both boxes show on the page all the time."
    height: 360
    controls:
      - { type: range, prop: --dim, label: Backdrop dimming, min: 0, max: 0.85, step: 0.05, value: 0.25 }
  - slug: use-case
    title: Slide-in menu
    kind: use-case
    description: "A site menu built as a popover. It slides in with `@starting-style`, dims the page and closes like any other popover."
    fallback: "Without popover support the menu shows as a normal list below the header, and the Menu and Close buttons do nothing. Without `@starting-style` it opens with no slide."
    height: 420
    controls:
      - { type: range, prop: --drawer, label: Drawer width, min: 12, max: 28, value: 18, unit: rem }
  - slug: paint-chips
    title: Paint chip fan
    kind: creative
    description: "The chips fan out when the popover opens. Each chip starts at 0 degrees with `@starting-style` and springs to its angle."
    fallback: "Without popover support, the palette shows below the button all the time, already fanned out. With popover but without `@starting-style`, the chips appear already fanned, with no motion."
    height: 420
    controls:
      - { type: range, prop: --spread, label: Fan spread, min: 4, max: 30, value: 20, unit: deg }
  - slug: sticky-notes
    title: Top-layer sticky notes
    kind: creative
    description: "Three `manual` popovers can be open at once. The top layer stacks them in the order they open, so the newest note always lands on top with no `z-index`. Drag the slider to spread them apart."
    fallback: Without popover support all three notes show on the page at once, and the buttons do nothing.
    height: 460
    controls:
      - { type: range, prop: --spread, label: Spread, min: 0, max: 10, step: 0.5, value: 5, unit: rem }
  - slug: spotlight-tour
    title: Spotlight tour
    kind: creative
    description: "A product tour built from one popover. Its `::backdrop` is a dark sheet with a `radial-gradient` hole, and a registered custom property glides the hole to each step."
    fallback: "Without popover support the tour shows as plain text below the page. Without `@property` the spotlight jumps instead of gliding."
    height: 480
    controls:
      - { type: range, prop: --hole, label: Spotlight size, min: 1.5, max: 6, step: 0.1, value: 2.7, unit: rem }
related: [invoker-commands, dialog, anchor-positioning, starting-style]
further:
  - { title: "HTML spec: the popover attribute", url: "https://html.spec.whatwg.org/multipage/popover.html" }
  - { title: "Invoker commands: command and commandfor", url: "https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API" }
---

The `popover` attribute turns any element into an overlay. A button with `popovertarget` opens and closes it. The browser then handles the hard parts:

- The popover renders in the top layer, above every `z-index`.
- `Esc` or a click outside closes an auto popover.
- The button gets the right expanded state for screen readers.
- Opening one auto popover closes any other auto popover.

### Auto or manual

`popover` on its own means `popover="auto"`. Use it for menus, pickers and anything else that should close when the user moves on. Use `popover="manual"` for things that must stay open, such as a toast the user has to dismiss.

### Animating in and out

`@starting-style` sets the styles a popover starts from when it opens. To animate the close too, transition `display` and `overlay` with `transition-behavior: allow-discrete`. Browsers that cannot animate the close will close the popover at once, which is a safe result.

### Plan for other browsers

Popover is Baseline, but older browsers ignore the attribute and show the content inline. If the content must stay hidden in those browsers, load the [popover polyfill](https://github.com/oddbird/popover-polyfill) only when `HTMLElement.prototype` has no `popover` property.

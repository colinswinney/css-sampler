---
title: Interest invokers
syntax:
  - { text: "<", kind: punctuation }
  - { text: a, kind: tag }
  - { text: " ", kind: punctuation }
  - { text: interestfor, kind: attribute }
  - { text: ">", kind: punctuation }
webFeature: interest-invokers
summary: "Show a hint, a preview card or any other element when someone shows interest in a link or button. Interest means hover, keyboard focus or a long press. The `interestfor` attribute wires it up with no script, and CSS sets the delays and styles each state."
mdn: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers
supports: "(interest-delay: 0s)"
tags: [html, overlays, accessibility]
names: ["interestfor"]
audiences: [ux]
demos:
  - slug: basics
    title: Link hints
    kind: basics
    description: "Each link names a `popover=\"hint\"` with `interestfor`. Hover a link or tab to it, and its summary opens after the start delay. Move away, and it closes after the end delay. While the hint is wanted, the link matches `:interest-source` and gets a pink fill. Press Esc to close a hint. Set both delays."
    fallback: The hints never open, and the links work as plain links. The delay controls change nothing.
    height: 360
    controls:
      - { type: range, prop: --start, label: Start delay, min: 0, max: 2000, step: 100, value: 500, unit: ms }
      - { type: range, prop: --end, label: End delay, min: 0, max: 2000, step: 100, value: 500, unit: ms }
  - slug: use-case
    title: Typeface hovercards
    kind: use-case
    description: "Each typeface name links to its Wikipedia page, and interest opens a card with a sample, a date and a short history. The first card waits for the first delay. Once a card is open, a `:has(:interest-source)` rule gives the other links the next delay, so moving along the line feels quick. The link still works as a link, so the card only adds to what the page already says."
    fallback: The cards never open. The paragraph reads the same, and each name stays a link to its Wikipedia page.
    height: 540
    controls:
      - { type: range, prop: --start, label: First card delay, min: 0, max: 2000, step: 100, value: 600, unit: ms }
      - { type: range, prop: --next, label: Next card delay, min: 0, max: 1000, step: 50, value: 0, unit: ms }
  - slug: paint
    title: Try before you paint
    kind: creative
    description: "Every swatch names the room with `interestfor`, and the room is not a popover. While a swatch has interest, a `:has(:interest-source)` rule repaints the wall with that swatch's paint, and the room matches `:interest-target`. Move away, and the wall goes back. Press a swatch to keep its paint. Set how long the preview waits."
    fallback: Hover and focus show nothing. Pressing a swatch still paints the wall.
    height: 400
    controls:
      - { type: range, prop: --start, label: Preview delay, min: 0, max: 1500, step: 100, value: 300, unit: ms }
  - slug: bookshelf
    title: Classics shelf
    kind: creative
    description: "Each spine is a link to the book's Wikipedia page. Show interest in a book, and `:interest-source` slides it up off the shelf while a hint gives its author, year and plot. Set how far the book slides and how long it waits."
    fallback: The books stay on the shelf, and no hint opens. Each spine still links to its Wikipedia page.
    height: 400
    controls:
      - { type: range, prop: --pull, label: Pull out, min: 0, max: 32, value: 24, unit: px }
      - { type: range, prop: --start, label: Start delay, min: 0, max: 1500, step: 100, value: 400, unit: ms }
  - slug: recipe
    title: Find the ingredient
    kind: creative
    description: "Each ingredient in the steps links to its Wikipedia page. Its `interestfor` names an item in the ingredients list, not a popover. Show interest in a link, and that item matches `:interest-target`, so it lights up with its amount. Pick how the item shows it."
    fallback: No ingredient lights up. The recipe reads the same, and each ingredient stays a link.
    height: 440
    controls:
      - { type: select, prop: --look, label: Highlight, options: [fill, ring, nudge], value: fill }
      - { type: range, prop: --start, label: Start delay, min: 0, max: 1000, step: 50, value: 200, unit: ms }
related: [popover-hint, popover, anchor-positioning, invoker-commands, has]
further:
  - { title: "HTML spec: interest invokers", url: "https://html.spec.whatwg.org/multipage/interactive-elements.html#interest-invokers" }
  - { title: "Open UI: interest invokers explainer", url: "https://open-ui.org/components/interest-invokers.explainer/" }
  - { title: "MDN: interest-delay", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interest-delay" }
  - { title: "MDN: :interest-source", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:interest-source" }
---

Add `interestfor` to a link or a button, and give it the `id` of another element. When someone shows interest in the trigger, the browser shows that element. Interest means a pointer that rests on the trigger, keyboard focus, or a long press on a touch screen:

```html
<a href="/docs/popover" interestfor="tip">The popover attribute</a>
<div id="tip" popover="hint">Puts any element in the top layer.</div>
```

The target is often a `popover="hint"`. A hint popover closes other hints, but it leaves menus and other popovers open. When interest ends, the browser closes it.

### Set the delays

The browser waits before it shows interest, so a passing pointer or a fast Tab key doesn't open every hint. It also waits before it ends interest, so the pointer can move from the trigger onto the hint. `interest-delay` sets both waits:

```css
a[interestfor] {
  interest-delay: 0.3s 0.2s;
}
```

The first value is `interest-delay-start`, and the second is `interest-delay-end`. Set them apart, as the basics demo does.

### Style each state

Two pseudo-classes match while interest lasts:

- `:interest-source` matches the trigger.
- `:interest-target` matches the element it names.

The target doesn't have to be a popover. In the recipe demo, it is an item in a list. With `:has()`, a parent can react too:

```css
.studio:has([data-paint="clay"]:interest-source) .wall {
  background: var(--clay);
}
```

### Position the hint

The trigger becomes the hint's implicit anchor, so anchor positioning needs no `anchor-name`:

```css
[popover="hint"] {
  inset: auto;
  margin: 0;
  position-area: block-end span-inline-end;
  position-try-fallbacks: flip-block;
}
```

Put this rule in `@supports (position-area: block-end)`. Without anchor positioning, `inset: auto` leaves the hint stuck in a corner.

### Accessibility

Chrome gives a plain hint to its trigger as the accessible description. A hint with headings or links gets the `tooltip` role, and its trigger gets an expanded state. Screen readers don't read hints the same way yet, so each trigger on this page also points at its hint with `aria-describedby`, as the ARIA tooltip pattern asks.

The plain hints on this page leave out `role="tooltip"`, which the pattern also asks for. In Chrome, that role makes a plain hint count as a rich one. The link then gets announced as collapsed, which suggests that Enter opens something, but Enter follows the link. The hovercards have headings, so they keep the role, and Chrome still marks their links as expanded.

A hint opens on focus, so it must never move focus into itself. Esc closes it, and the pointer can rest on it without closing it. Some screen readers skip descriptions, so a hint must only add to what the page already says. Put anything people need on the page or behind a button.

### Plan for other browsers

Only Chrome and Edge support interest invokers. Firefox and Safari ignore `interestfor`, so the hints never open there, and `:interest-source` matches nothing. Every link and button on this page still does its own job. The hint only adds to it.

`@supports` can't test an HTML attribute. This page tests `interest-delay` instead, because Chrome shipped the property and the attribute in the same version.

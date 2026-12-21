---
title: "@starting-style"
syntax:
  - { text: "@starting-style", kind: property }
  - { text: " { ", kind: punctuation }
  - { text: opacity, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: "0", kind: value }
  - { text: "; }", kind: punctuation }
webFeature: starting-style
summary: "Give an element somewhere to start from when it first appears. A transition needs a before and an after. An element that was just added, or that comes back from `display: none`, has no before, so it would pop in. `@starting-style` sets those first values, and the element slides or fades in from them."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style
supportsScript: "'CSSStartingStyleRule' in window"
tags: [css, animation]
names: ["@starting-style"]
audiences: [motion]
demos:
  - slug: basics
    title: Where it starts
    kind: basics
    description: "The note's own rule says where it ends. `@starting-style` says where it starts the first time it shows. The dashed box draws those start values. Pick a start transform and a start opacity, then turn the note off and on. It enters from the dashed box. Turning it off is instant, because `@starting-style` only covers the entry."
    fallback: "The note appears at once in its place, with every start value. The dashed box still moves with the controls. Chrome and Edge before 117, Firefox before 129 and Safari before 17.5 show this."
    height: 316
    controls:
      - { type: select, prop: --from, label: Start transform, options: ["translateY(3rem)", "translateX(-5rem)", "scale(0.4)", "rotate(-25deg) scale(0.7)"], value: "translateY(3rem)" }
      - { type: range, prop: --start-opacity, label: Start opacity, min: 0, max: 1, step: 0.1, value: 0 }
  - slug: use-case
    title: Confirm dialog
    kind: use-case
    description: "Press Delete draft. The modal dialog grows and fades in from the values in `@starting-style`, and its backdrop darkens from clear. Set the start size and how far below its place the dialog starts, then open it again. In Chrome and Edge it also shrinks away when it closes, because `transition-behavior: allow-discrete` and `overlay` keep it on screen until the fade ends."
    fallback: "The dialog and its backdrop appear at once, with no grow or fade, so the controls change nothing. Focus, Esc and both buttons work the same. Safari and Firefox have no `overlay`, so the dialog closes at once there even with `@starting-style`. The Delete draft button uses invoker commands, which arrived in Chrome 135, Firefox 144 and Safari 26.2. Before those versions the dialog never opens."
    height: 219
    controls:
      - { type: range, prop: --start-scale, label: Start size, min: 0.5, max: 1.2, step: 0.05, value: 0.85 }
      - { type: range, prop: --start-y, label: Start offset, min: -4, max: 4, step: 0.5, value: 2, unit: rem }
  - slug: deal-cards
    title: Deal the cards
    kind: creative
    description: "Each card ends in a fan, and `@starting-style` puts it back on the deck: one card width plus a gap to the side for each step from the middle, one card height up, and turned by Start spin. Each card waits a little longer than the one before. The top card of the deck shows the start spin. Change it, then deal the hand again."
    fallback: "The five cards appear at once in their fan. The top card of the deck still turns with the Start spin control."
    height: 347
    controls:
      - { type: range, prop: --spin, label: Start spin, min: -180, max: 180, step: 15, value: -90, unit: deg }
  - slug: fireworks
    title: Fireworks
    kind: creative
    description: "Twelve sparks sit on two circles, placed with `cos()` and `sin()`. `@starting-style` puts each one closer to the middle, at a share of its own radius set by Start spread, small and see-through. The dashed ring marks where the outer sparks start, and the inner sparks start inside it. Launch the firework again to see the sparks burst out. At a Start spread of 1, each spark starts where it ends, so it only grows and fades in."
    fallback: "The sparks appear at once on their two circles. The dashed ring still grows and shrinks with Start spread, and the spark color still changes."
    height: 380
    controls:
      - { type: range, prop: --spread, label: Start spread, min: 0, max: 1, step: 0.05, value: 0.2 }
      - { type: color, prop: --spark, label: Spark color, value: "#ffd23f" }
  - slug: pop-up-card
    title: Pop-up card
    kind: creative
    description: "The card is a popover with `role=\"dialog\"`. It is not modal, so the page behind stays usable and is not dimmed. `@starting-style` folds it flat on its hinge with `rotateX()`, so it stands up toward you as it opens. Set the fold and the hinge, then open the card. In Chrome and Edge it folds back down when it closes, because `overlay` keeps it in the top layer until the fold ends."
    fallback: "The card appears at once, standing up, so the controls change nothing. Escape, a click outside and Close the card still close it. Safari and Firefox have no `overlay`, so the card closes at once there even with `@starting-style`."
    height: 368
    controls:
      - { type: range, prop: --fold, label: Start fold, min: 0, max: 90, step: 5, value: 80, unit: deg }
      - { type: select, prop: --hinge, label: Hinge, options: [bottom, top, center], value: bottom }
related: [transition-behavior, transitions, display-animation, overlay, popover, dialog, details-content, anchor-positioning-animations]
further:
  - { title: "CSS Transitions Level 2: @starting-style", url: "https://drafts.csswg.org/css-transitions-2/#defining-before-change-style" }
  - { title: "MDN: transition-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior" }
  - { title: "Chrome for Developers: Four new CSS features for smooth entry and exit animations", url: "https://developer.chrome.com/blog/entry-exit-animations" }
---

A CSS transition runs when a value changes. An element that has just been added to the page has no old value, so it appears at once. The same goes for an element that comes back from `display: none`. `@starting-style` gives it one:

```css
.note {
  opacity: 1;
  translate: 0;
  transition: opacity 0.4s, translate 0.4s;
}

@starting-style {
  .note {
    opacity: 0;
    translate: 0 2rem;
  }
}
```

The browser uses the values in `@starting-style` only when the element gets its first style: when it is added, when the page loads, or when its `display` changes from `none`. Every later change transitions from the current value, as usual.

You can also nest the rule inside the selector:

```css
.note {
  opacity: 1;

  @starting-style {
    opacity: 0;
  }
}
```

### Entry only

`@starting-style` sets where an entry starts. It has no say in the exit. To animate an element out, transition it to new values before it goes, and keep it on screen until the transition ends. For `display: none`, that takes `transition-behavior: allow-discrete`:

```css
.note {
  transition: opacity 0.4s, display 0.4s;
  transition-behavior: allow-discrete;
}

.note[hidden] {
  display: none;
  opacity: 0;
}
```

Put `allow-discrete` in its own `transition-behavior` declaration. An older browser that does not know the keyword drops the whole `transition` shorthand that holds it.

### Dialogs and popovers

A dialog or popover moves into the top layer when it opens. For an entry, `@starting-style` is all it needs. Put the rule after the open state, so it wins:

```css
dialog[open] {
  opacity: 1;
}

@starting-style {
  dialog[open] {
    opacity: 0;
  }
}
```

The exit is harder. The element leaves the top layer the moment it closes. Add `overlay` and `display` to the transition, with `allow-discrete`, and the browser keeps it there until the transition ends. The confirm dialog and pop-up card demos do this inside `@supports (overlay: auto)`.

### Plan for other browsers

Chrome and Edge 117, Firefox 129 and Safari 17.5 support `@starting-style`. An older browser drops the whole rule, so the element appears at once in its final state. That is a fine fallback, so most designs need nothing more.

Exits are less even. Only Chrome and Edge support `overlay`, so a dialog or popover closes at once in Firefox 159 and in Playwright's WebKit 27.2 build. Firefox 159 also can't transition `display`. It parses `allow-discrete`, but an element still vanishes at once when it gets `display: none`.

### Respect reduced motion

Put the transitions inside `@media (prefers-reduced-motion: no-preference)`. Without a transition, `@starting-style` does nothing, so the element appears at once and stays readable.

### Accessibility

`@starting-style` only changes how an element arrives. The HTML still has to say what the element is. The delete confirmation is an alert dialog, with `role="alertdialog"` and `aria-describedby` on the warning, and focus starts on Keep it. The card is a non-modal popover with `role="dialog"`, so it has no dimmed backdrop, and Tab moves from Open the card into it. The saved note in the basics demo sits inside a status region that is always on the page, so screen readers can announce it when it appears.

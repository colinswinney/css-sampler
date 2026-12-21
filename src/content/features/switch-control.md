---
title: Switch control
syntax:
  - { text: "<", kind: punctuation }
  - { text: input, kind: tag }
  - { text: " ", kind: punctuation }
  - { text: type="checkbox", kind: attribute }
  - { text: " ", kind: punctuation }
  - { text: switch, kind: attribute }
  - { text: ">", kind: punctuation }
webFeature: switch-control
summary: Turn a checkbox into an on and off switch with one attribute. The browser draws the switch, and screen readers announce it as a switch that is on or off. It is still a checkbox underneath, so forms, labels, `:checked` and the keyboard all work as before.
mdn: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox
supportsScript: "'switch' in HTMLInputElement.prototype"
tags: [html, forms, accessibility]
names: ["switch"]
audiences: [ux]
demos:
  - slug: basics
    title: One input, two looks
    kind: basics
    description: "Both rows use the same input. The second one adds the `switch` attribute, and the browser draws a switch instead of a box. `accent-color` colors the checked box and the track of a switch that is on. `direction: rtl` moves the on side of the switch to the left. Pick a color and a direction, then press each row."
    fallback: "Both rows show a checkbox. The color still works, and the direction select changes nothing. Chrome, Edge and Firefox don't support the `switch` attribute yet."
    height: 207
    controls:
      - { type: color, prop: --accent, label: accent-color, value: "#3b7bdc" }
      - { type: select, prop: --dir, label: direction, options: [ltr, rtl], value: ltr }
  - slug: use-case
    title: Settings that act at once
    kind: use-case
    description: "Each setting takes effect as soon as you flip it, so a switch fits better than a checkbox. Use a checkbox for a choice that waits for a submit button. The whole row is the label, so it is a big target. Screen readers hear the name, the note and on or off. A switch takes any width and height, so set the size and the color."
    fallback: "Each row ends in a checkbox. It grows with the size control, as a square. The color control still works."
    height: 337
    controls:
      - { type: range, prop: --size, label: Switch height, min: 18, max: 36, step: 2, value: 22, unit: px }
      - { type: color, prop: --accent, label: accent-color, value: "#3b7bdc" }
  - slug: light-switches
    title: Up or down for on?
    kind: creative
    description: "`writing-mode: vertical-lr` stands each switch on its end. In a vertical switch, the on side is the end of the line, so with `direction: ltr`, down is on, as in the UK. Pick `rtl`, and up is on, as in the US and Canada. Each bulb lights when its switch is on. Change the light color too."
    fallback: "Each plate has a checkbox, and the bulb lights when you tick it. The direction select does nothing."
    height: 212
    controls:
      - { type: select, prop: --dir, label: direction, options: [ltr, rtl], value: ltr }
      - { type: color, prop: --light, label: Light color, value: "#ffd23f" }
  - slug: robot
    title: Robot power
    kind: creative
    description: "The robot's power switch sits on its chest. The Size control sets `zoom` on the switch, which scales it as one piece and keeps the shape the browser draws. The robot's eyes light up and it smiles while the switch is on, through `.robot:has(:checked)`."
    fallback: "A checkbox powers the robot. The Size control scales the checkbox in the same way."
    height: 296
    controls:
      - { type: range, prop: --size, label: Size, min: 1, max: 3, step: 0.25, value: 2 }
  - slug: night-mode
    title: Night reading
    kind: creative
    description: "The switch sets `color-scheme: dark` on its card through `:has(#night:checked)`. The card's colors use `light-dark()`, so they swap. The switch is a native control, so it redraws for the dark scheme too. Its track is darker while it is off. Pick a color for the track while it is on."
    fallback: "A checkbox turns the card dark and light in the same way. The color control colors the checkbox."
    height: 262
    controls:
      - { type: color, prop: --accent, label: accent-color, value: "#3b7bdc" }
related: [input-checkbox, accent-color, has, color-scheme, writing-mode, light-dark]
further:
  - { title: "WebKit: Release notes for Safari 17.4", url: "https://webkit.org/blog/15063/webkit-features-in-safari-17-4/" }
  - { title: "WHATWG HTML pull request: Add switch attribute", url: "https://github.com/whatwg/html/pull/9546" }
  - { title: "ARIA Authoring Practices: Switch pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/switch/" }
---

A switch shows a setting that is on or off and takes effect at once. Add the `switch` attribute to a checkbox:

```html
<label>
  Wi-Fi
  <input type="checkbox" switch checked>
</label>
```

The browser draws a track with a thumb that slides across. Everything else is the checkbox you know: the `checked` attribute, the `change` event, the `:checked` selector, form submission and Space to flip it.

### Switch or checkbox?

Use a switch when the change happens as soon as you flip it, such as turning on Wi-Fi. Use a checkbox when the choice waits for a submit button, such as "Email me the receipt". A checkbox can also be indeterminate. A switch can't: it is only ever on or off.

### Screen readers

Safari maps the input to the ARIA switch role, so screen readers announce a switch that is on or off, not a checkbox that is checked. Write the label for the thing the switch controls, such as "Wi-Fi". Don't change the label when the state changes: the screen reader already says on or off. This page follows the ARIA Authoring Practices switch pattern.

A browser without the attribute shows a plain checkbox, which screen readers announce as a checkbox. That still makes sense, because a checkbox and a switch both mean on or off.

### Style a switch

Safari draws the switch, so you style it the way you style a checkbox:

- `accent-color` colors the track while the switch is on.
- `inline-size` and `block-size` set its size. Font size doesn't change it.
- `direction: rtl` moves the on side to the left.
- A vertical `writing-mode` stands it up. The on side is then the end of the line, which is down with `vertical-lr`.
- `color-scheme: dark` gives it dark colors.

WebKit has tried `::thumb` and `::track` pseudo-elements to style each part, but they wait on a wider plan for styling form controls. Safari 27.2 doesn't support them. So the off track stays pale, and on a light page it can be hard to see where the switch ends. The demos on this page draw an outline around each switch, so its edge has enough contrast.

`appearance: none` removes the drawing completely, as it does for a checkbox. Then you draw both states yourself, for example with `::before` and `::after`.

### Plan for other browsers

Only Safari 17.4 and later supports the switch attribute. Chrome, Edge and Firefox ignore it, so they show a checkbox, and the form still works. Styles you write for the switch, such as a size, apply to that checkbox too. Check that each one still looks right as a checkbox.

`@supports` can't test an HTML attribute. In JavaScript, `'switch' in HTMLInputElement.prototype` is true where switches work. This page's support check uses that test. CSS has no exact test, so the demos guess with `@supports (hanging-punctuation: first) and (transition-behavior: allow-discrete)`. Only Safari supports the first, and Safari 17.4 added the second along with switches. The guess fails if Chrome or Firefox add `hanging-punctuation` before switches. The demos use it only for the outline around each switch.

---
title: "::details-content"
syntax:
  - { text: "::details-content", kind: value }
  - { text: " { ", kind: punctuation }
  - { text: padding, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: 1rem, kind: value }
  - { text: " }", kind: punctuation }
webFeature: details-content
summary: Style the part of a `details` element that opens and closes. `::details-content` is one box around everything after the summary, so you can pad it, frame it, move it and animate it with no wrapper in the HTML. It is also how a closed `details` element hides its content, so you can change that too.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content
supports: "selector(::details-content)"
tags: [css, selectors, animation]
names: ["::details-content"]
audiences: [ux, motion]
demos:
  - slug: basics
    title: One box for the answer
    kind: basics
    description: "The answer has two paragraphs and no wrapper. `details[open]::details-content` draws one panel around both, with a colored edge and padding. The summary stays outside the panel. The rule needs `[open]`, because a closed details element hides the paragraphs but not the box around them, so the padding, edge and background would still show as an empty strip. Change the padding and the edge color, then close the answer."
    fallback: "The two paragraphs sit under the question with no panel, edge or padding, so the controls change nothing. Chrome and Edge before 131, Firefox before 143 and Safari before 18.4 show this."
    height: 199
    controls:
      - { type: range, prop: --pad, label: Padding, min: 0, max: 2, step: 0.25, value: 1, unit: rem }
      - { type: color, prop: --accent, label: Edge color, value: "#0f8a7a" }
  - slug: use-case
    title: Read more
    kind: use-case
    description: "The first paragraph of the review sits before the `details` element, so it is always visible. Only the rest is inside. Its `::details-content` box clips to a height of `0` when closed, and `interpolate-size` lets it slide to `auto` when open. Change the open time, then open the review."
    fallback: "Opening the review shows the rest at once, so Open time changes nothing. Firefox 159 supports `::details-content` but has no `interpolate-size`, so it opens at once too. Chrome 159 and Playwright's WebKit 27.2 build slide it open."
    height: 432
    controls:
      - { type: range, prop: --open-time, label: Open time, min: 100, max: 1500, step: 100, value: 500, unit: ms }
  - slug: envelope
    title: Letter in an envelope
    kind: creative
    description: "The summary is the front of the envelope, and `::details-content` is the letter. Both share one grid cell, and the summary sits on top. When the `details` element opens, the letter rises out by Rise and turns by Tilt. When it closes, `content-visibility` waits for the letter to slide back in before it hides it. Change the rise and the tilt."
    fallback: "The letter sits under the envelope, flat and in the normal flow, with no paper, so the controls change nothing. The envelope still opens and closes it."
    height: 417
    controls:
      - { type: range, prop: --rise, label: Rise, min: 5, max: 8, step: 0.5, value: 7, unit: rem }
      - { type: range, prop: --tilt, label: Tilt, min: -8, max: 8, step: 1, value: -3, unit: deg }
  - slug: window-blind
    title: Window blind
    kind: creative
    description: "The view outside is `::details-content`. It covers the blind in the same grid cell, and its background is the sky. A closed `details` element clips it with Reveal, so opening it uncovers the view like a blind going up. Change the sky, then pick a reveal, lower the blind and raise it again."
    fallback: "The view is a plain sign under the button, with no sky, so neither control changes anything. The button still shows and hides the sign."
    height: 312
    controls:
      - { type: color, prop: --sky, label: Sky, value: "#8fd3ff" }
      - { type: select, prop: --reveal, label: Reveal, options: ["inset(100% 0 0 0)", "inset(0 0 100% 0)", "inset(0 50%)", "inset(50%)"], value: "inset(100% 0 0 0)" }
  - slug: drawers
    title: Chest of drawers
    kind: creative
    description: "Each drawer is a `details` element, and its `::details-content` is the inside of the drawer. That box is a grid whose one row slides from `0fr` to `1fr`. Every browser can interpolate that, so it needs no `interpolate-size`. The drawer sizes from its contents, and Minimum depth only sets a floor, so larger text never gets cut off. Open and close the drawers. Change the minimum depth and the color of the lining."
    fallback: "Each drawer shows its contents straight under its front when open, with no lining and no slide, so the controls change nothing."
    height: 576
    controls:
      - { type: range, prop: --depth, label: Minimum depth, min: 5, max: 7, step: 0.5, value: 5.5, unit: rem }
      - { type: color, prop: --lining, label: Lining, value: "#f6e3c4" }
related: [details, details-name, open-pseudo, calc-size, interpolate-size, content-visibility, transition-behavior, starting-style]
further:
  - { title: "CSS Pseudo-Elements Level 4: ::details-content", url: "https://drafts.csswg.org/css-pseudo-4/#details-content-pseudo" }
  - { title: "Chrome for Developers: More options for styling details", url: "https://developer.chrome.com/blog/styling-details" }
---

`::details-content` selects the part of a `<details>` element that opens and closes. That is everything after the `<summary>`, in one box:

```css
details[open]::details-content {
  padding: 1rem;
  border-inline-start: 0.4rem solid teal;
}
```

Before this pseudo-element, a panel like that needed a wrapper `<div>` around the content. Now the HTML can stay plain.

### Style the panel only when it is open

A closed details element hides what is inside `::details-content`, but the box itself still renders. Without `[open]`, the rule above leaves an empty strip under a closed summary, with the padding, the edge and any background.

Put the panel's padding, border and background on `details[open]::details-content`. If the panel animates closed, slide its block padding and borders to `0` along with the height. The drawer demo does this with its bottom border.

### How a closed details element hides its content

The browser hides the content of a closed details element with `content-visibility: hidden` on `::details-content`. The content still exists. It just isn't drawn, and screen readers skip it too.

Don't override that rule to show a preview. With `content-visibility: visible` on a closed details element, a screen reader reads all of the content while the summary says it is collapsed. After opening, it reads the content again. For a preview, put the preview text before the details element and only the rest inside. The Read more demo does that:

```html
<p>I wore these boots on a three-day hike…</p>
<details>
  <summary>Read the whole review</summary>
  <p>The laces came loose…</p>
</details>
```

### Animate opening and closing

`::details-content` is the part to animate. Two things make a smooth close:

- `content-visibility` must wait until the close ends. Transition it with `transition-behavior: allow-discrete`, and leave `block-size` at `transition-behavior: normal`, as the code below does. Playwright's WebKit 27.2 build doesn't wait: it hides the content as soon as the details element closes, so the box closes empty. In Firefox 159, which has no `interpolate-size`, `allow-discrete` on `block-size` holds it at 0 for half the transition.
- `block-size` can slide between `0` and a fixed length in every browser. To slide to `auto`, add `interpolate-size: allow-keywords`.

```css
details::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  transition: block-size 0.4s, content-visibility 0.4s;
  transition-behavior: normal, allow-discrete;
}

details:not([open])::details-content {
  block-size: 0;
}
```

Chrome and Edge support `interpolate-size`. Playwright's WebKit 27.2 build slides to `auto` too, but Safari 27.2 itself is not tested here. Firefox 159 opens and closes at once. Transforms, opacity, `clip-path` and `grid-template-rows` need no `interpolate-size`, so the envelope, window and drawer demos slide in all three. In Playwright's WebKit 27.2 build, though, the letter, the view and the drawer contents disappear the moment you close them, and only the empty paper, sky or drawer slides.

### Lay it out

The details element can be a grid or a flex container, and `::details-content` is one of its items. The envelope and window demos put the summary and the content in the same grid cell.

Pick grid over flex when the height slides to `auto`. In Chrome 159 and Playwright's WebKit 27.2 build, a details element with `display: flex` and `flex-direction: column` jumps to its full height instead.

### Plan for other browsers

Chrome and Edge 131, Firefox 143 and Safari 18.4 support `::details-content`. An older browser drops every rule whose selector has it. The details element still opens and closes, with the content in a plain block under the summary. So style the content's own elements for the basics, and keep `::details-content` for the panel and the motion.

### Accessibility

A details element is a native disclosure. The summary is a button, Enter and Space toggle it, and screen readers hear whether it is expanded. `::details-content` only changes how the content looks. Don't put a heading inside the summary, because some screen readers drop it.

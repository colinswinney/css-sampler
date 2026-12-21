---
title: Scroll markers
syntax:
  - { text: scroll-marker-group, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: after tabs, kind: value }
  - { text: ";", kind: punctuation }
webFeature: scroll-markers
summary: Build a carousel from a scroll container and CSS. The browser makes a dot for each slide and arrow buttons for the ends, and it handles focus, keys and the current state.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels
supports: "selector(::scroll-marker)"
tags: [css, scrolling, carousels, selectors]
names: ["scroll-marker-group", "::scroll-marker", ":target-current"]
audiences: [ux]
demos:
  - slug: basics
    title: Dots and arrows
    kind: basics
    description: "`scroll-marker-group` on the scroller turns on a group of markers. Each slide's `::scroll-marker` is one dot, and `:target-current` marks the slide in view. `::scroll-button()` adds the arrows. Move the dots above or below, and set their size."
    fallback: The slides scroll sideways with a normal scrollbar. There are no dots or arrows.
    height: 360
    controls:
      - { type: select, prop: --group, label: Dots go, options: [after, before], value: after }
      - { type: range, prop: --dot, label: Dot size, min: 8, max: 20, value: 12, unit: px }
  - slug: use-case
    title: Product photos
    kind: use-case
    description: Each marker is a thumbnail. A marker belongs to its slide, so it reads the slide's `--swatch` to paint itself. With the `tabs` keyword, the thumbnails are tabs and the arrow keys move between colors. Set the thumbnail size.
    fallback: The photos scroll sideways with a normal scrollbar. There are no thumbnails or arrows.
    height: 500
    controls:
      - { type: range, prop: --thumb, label: Thumbnail size, min: 2.75, max: 4.5, step: 0.25, value: 3.5, unit: rem }
  - slug: paged-story
    title: A story in pages
    kind: creative
    description: The story flows into columns that scroll sideways. `::column::scroll-marker` gives every column a page number, so nobody has to count the pages. Show more columns at once, and the browser makes more pages and more markers.
    fallback: The story still flows into columns that scroll sideways. There are no page numbers or arrows.
    height: 460
    controls:
      - { type: range, prop: --columns, label: Columns in view, min: 1, max: 3, value: 1 }
  - slug: planets
    title: Planet tour
    kind: creative
    description: A vertical carousel, with the markers before it. Each marker is a planet drawn at its size next to Jupiter, squeezed by `pow()`. At a curve of 1 the sizes are true to scale, and Mercury almost disappears. Set the curve.
    fallback: The planets scroll up and down with a normal scrollbar. There are no planet markers or arrows.
    height: 440
    controls:
      - { type: range, prop: --curve, label: Size curve, min: 0.2, max: 1, step: 0.05, value: 0.4 }
  - slug: recipe
    title: Recipe steps
    kind: creative
    description: Plain links in the step list point at the steps. `scroll-target-group` on the list makes them markers, and `:target-current` marks the step in view as you scroll. A small script copies that state to `aria-current`. Turn the group off to compare.
    fallback: The links still jump to each step. The list doesn't mark the step in view.
    height: 420
    controls:
      - { type: select, prop: --group, label: scroll-target-group, options: [auto, none], value: auto }
related: [scroll-buttons, scroll-target-group, column-pseudo, scroll-snap, container-scroll-state-queries]
further:
  - { title: "Chrome for Developers: Carousels with CSS", url: "https://developer.chrome.com/blog/carousels-with-css" }
  - { title: "MDN: ::scroll-marker", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-marker" }
---

A carousel used to need a script for its dots, its arrows, and the code that keeps them in step with the scroll position. Scroll markers move that work into CSS. Start with a scroll container that snaps:

```css
.track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-marker-group: after;
  scroll-marker-group: after tabs;
}
```

### The parts

- `scroll-marker-group` creates a box for the markers, before or after the scroller.
- `::scroll-marker` is one marker for each slide. Style it like any element, and give it a name with the alt text in `content`, such as `content: "" / attr(data-label)`.
- `:target-current` matches the marker of the slide in view.
- `::scroll-button(inline-start)` and `::scroll-button(inline-end)` are real buttons. They scroll by one page, and they turn disabled at the ends.
- `::column::scroll-marker` gives one marker to each column of a multi-column scroller.

### Tabs or links

With `tabs`, the markers form a tablist. There is one tab stop, the arrow keys move between markers, and the current marker is the selected tab. That matches the tabbed carousel pattern. With `links`, the default, each marker is a link and gets its own tab stop.

Chrome added the `tabs` and `links` keywords in version 154. Chrome 135 to 153 drop any declaration that uses them, and the markers disappear. Put a plain `scroll-marker-group: after;` on the line before. Those versions keep it, and their markers already work as tabs. A value with `var()` can't fall back to an earlier line, so put the `tabs` line inside `@supports (scroll-marker-group: after tabs)`.

### Markers from links

`scroll-target-group: auto` turns plain anchor links into markers. It suits a table of contents. The link whose target is in view matches `:target-current`. That state is visual only, so copy it to `aria-current` with a small script.

### Plan for other browsers

Without support, the scroller still scrolls and snaps. Put the marker and button styles inside `@supports selector(::scroll-marker)`. Leave enough padding that the content reads well without the arrows on top of it.

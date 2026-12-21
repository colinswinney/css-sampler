---
title: "::column"
syntax:
  - { text: "::column", kind: value }
  - { text: " { ", kind: punctuation }
  - { text: scroll-snap-align, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: start, kind: value }
  - { text: " }", kind: punctuation }
webFeature: column-pseudo
summary: "Select each column of a multi-column layout. `::column` takes only scroll snap properties, so a scroller can stop at every column, and it can carry a `::scroll-marker`. With `column-wrap` and `column-height`, columns also wrap into rows that fit the screen."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::column
supports: "selector(::column)"
tags: [css, layout, scrolling, selectors]
names: ["::column", "column-wrap", "column-height"]
audiences: [design, ux]
demos:
  - slug: basics
    title: Snap to each column
    kind: basics
    description: "The article has a fixed height, so its text flows into new columns to the side. `::column { scroll-snap-align: start }` makes every column a snap stop, so a scroll never ends between two columns. `::column::scroll-marker` adds one dot per column, as a link. Show more columns at once. They get narrower and hold less text, so the browser makes more of them, and more dots."
    fallback: "The text still flows into columns that scroll sideways with a scrollbar. There is no snapping and there are no dots. Columns in view still works, because that part is plain multi-column layout."
    height: 388
    controls:
      - { type: range, prop: --count, label: Columns in view, min: 1, max: 4, value: 2 }
  - slug: use-case
    title: Columns that fit the box
    kind: use-case
    description: "Columns taller than the screen make you scroll down, then back up to start the next one. `column-height` caps each row of columns, and `column-wrap: wrap` starts a new row below. So you read across a row, then scroll down to the next. `::column` snaps each row to the top. Switch to `nowrap`, and the extra columns go to the side instead."
    fallback: "The text fills two columns as tall as the box, and the rest overflows into more columns to the side. You scroll sideways, and neither control changes anything. Chrome and Edge 135 to 144 have `::column` but not `column-wrap`, so they show the same sideways layout, but each column snaps into place."
    height: 372
    controls:
      - { type: select, prop: --wrap, label: column-wrap, options: [wrap, nowrap], value: wrap }
      - { type: range, prop: --height, label: column-height, min: 6, max: 16, step: 1, value: 8, unit: rem }
  - slug: cookbook
    title: Cookbook pages
    kind: creative
    description: "`break-before: column` starts each recipe on a fresh column, so every column is a page, and each page gets a marker link. Switch to `auto`, and the recipes run on, so a recipe can start partway down a page and split across two. Taller pages then need fewer markers. Page height sets how much fits in one column."
    fallback: "The recipes still sit in columns that scroll sideways with a scrollbar, and Page height still works. There are no markers and no snapping. Firefox 159 ignores `break-before: column`, so its recipes always run on, and the `break-before` select changes nothing there."
    height: 465
    controls:
      - { type: select, prop: --break, label: break-before, options: [column, auto], value: column }
      - { type: range, prop: --page, label: Page height, min: 11, max: 18, step: 1, value: 15, unit: rem }
  - slug: comic-page
    title: Comic page
    kind: creative
    description: "Each panel is exactly as tall as `column-height`, so every panel fills a column. `column-wrap: wrap` starts a new row of columns when a row is full. With one panel per row, the panels stack, and each `::column` is a snap target, so every scroll stops at the top of a panel. Raise Panels per row. The panels reflow into rows, like a comic page, and still read left to right, then down. From three per row, the whole page fits in the box, so there is nothing to scroll."
    fallback: "Each column is as tall as the box, so two panels stack in each column. The panels read down the first column, then down the next. With one panel per row, the extra columns scroll sideways, and Panels per row sets how many columns fit in the box. Chrome and Edge 135 to 144 show the same layout and snap to each column."
    height: 420
    controls:
      - { type: range, prop: --per-row, label: Panels per row, min: 1, max: 4, value: 1 }
  - slug: elevator
    title: Elevator
    kind: creative
    description: "Each floor is one column. `column-wrap: wrap` with one column per row stacks the floors, so the shaft scrolls up and down. Each floor's `::column::scroll-marker` is a button on the panel. The markers form a tablist, so the arrow keys ride the elevator. Pick the color of the light."
    fallback: "The floors sit side by side and scroll sideways, one floor in view at a time. There are no buttons, and Button light changes nothing. Chrome and Edge 135 to 144 show the buttons, but the floors still scroll sideways."
    height: 306
    controls:
      - { type: color, prop: --light, label: Button light, value: "#ffb000" }
related: [column-wrap, multi-column, scroll-markers, scroll-buttons, scroll-snap, column-span]
further:
  - { title: "CSS Multi-column Layout Level 2: the ::column pseudo-element", url: "https://drafts.csswg.org/css-multicol-2/#column-pseudo" }
  - { title: "CSS Multi-column Layout Level 2: column-wrap", url: "https://drafts.csswg.org/css-multicol-2/#cwr" }
  - { title: "MDN: column-wrap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/column-wrap" }
  - { title: "Chrome for Developers: Carousels with CSS", url: "https://developer.chrome.com/blog/carousels-with-css" }
---

`::column` selects the columns of a multi-column container. There is one for each column the content makes, and one rule styles them all:

```css
.article {
  columns: 16rem;
  block-size: 20rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.article::column {
  scroll-snap-align: start;
}
```

The article has a fixed height, so the text overflows into new columns to the side. Each column is now a snap stop, and the article scrolls one column at a time.

### What it can style

`::column` is an empty box with the same size and place as its column. It takes only three properties: `scroll-snap-align`, `scroll-snap-stop` and `scroll-margin`. A background, a border or an outline won't paint. Chrome reports them in `getComputedStyle()`, but nothing shows on screen.

It can also have a scroll marker of its own, as `::column::scroll-marker`. With `scroll-marker-group` on the container, each column gets a dot or a page button, as in the scroll markers carousel. Columns come from the content, so the number of markers changes with the width of the box.

### Columns as slides

`break-before: column` makes an element start a new column. Give it to every item, and each item becomes one slide, with no wrapper to measure. The cookbook demo does this with recipes.

### Rows of columns

Chrome 145 added `column-height` and `column-wrap`. `column-height` sets the height of each row of columns. `column-wrap: wrap` starts a new row below when one is full, instead of overflowing to the side:

```css
.article {
  columns: 2;
  column-height: 70vh;
  column-wrap: wrap;
}
```

The initial value, `auto`, already wraps when `column-height` is set, so the `wrap` line is there to be explicit. `::column` snapping works across rows too. Set `scroll-snap-type: y` or `both` on the scroller.

The reading order runs along each row, then down to the next row. Make sure that order is clear when two rows are on screen.

### Keyboard and screen readers

The text in each column is ordinary text, and Tab and screen readers follow the HTML. Markers come in two kinds, and for columns the choice matters.

With `scroll-marker-group: after`, each marker is a link with its own Tab stop. Every column's text stays in the accessibility tree. After a marker scrolls to its column, Chrome 159 drops focus to the page. The basics and cookbook demos have a short script that moves focus to the scroller instead.

With `scroll-marker-group: after tabs`, the markers form a tablist with one Tab stop, and the arrow keys move between them. But Chrome 159 then exposes only the content that starts in the current column. Text that flows on from an earlier column drops out of the accessibility tree, so a screen reader can't reach it. Use `tabs` only when each item fills its own column, as each floor does in the elevator. Even then, the result is not a complete APG tablist. Chrome 159 exposes the group as a tablist with no name, and it gives the tabs no `tabpanel` to control. CSS has no way to name `::scroll-marker-group` or to link a marker to its column, so the elevator's region name, Floors, has to carry the context.

Each marker needs a name. Write it after the slash in `content`, such as `content: "" / "Page " counter(page)`, because a marker has no HTML of its own.

### Plan for other browsers

Only Chrome and Edge support `::column`. Firefox and Safari keep the multi-column layout, so the content stays readable, but they don't snap or show markers. Keep the scrollbar unless markers are there to replace it, and put the marker styles inside `@supports selector(::column)`.

Without `column-height`, a multi-column box with a fixed height overflows into extra columns to the side. Plan for that layout, because it is what Firefox, Safari and Chrome before 145 show.

In Playwright's WebKit 27.2 build, an item with a fixed height and `break-before: column`, inside a multi-column scroller with a fixed height, painted nothing. The comic and elevator demos size each item to the column instead, which needs no break.

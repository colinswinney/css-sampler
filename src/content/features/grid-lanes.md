---
title: grid-lanes
syntax:
  - { text: display, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: grid-lanes, kind: value }
webFeature: grid-lanes
summary: "Masonry layout in plain CSS. You define lanes with `grid-template-columns`, as in grid. Each item then goes into whichever lane is shortest, so items of different heights pack together with no gaps. `fit-tolerance` decides how close two lanes must be to count as a tie."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes
supports: "(display: grid-lanes)"
tags: [css, layout]
names: ["display: grid-lanes", "fit-tolerance"]
audiences: [design]
demos:
  - slug: basics
    title: Shortest lane first
    kind: basics
    description: "Each number shows the tile's place in the HTML. The browser puts each tile at the top of whichever lane is shortest at that moment, so tiles of different heights pack together. Switch the layout to `grid` to see the gaps that a regular grid leaves. Change the number of lanes, and the tiles find new places. This demo sets `fit-tolerance: 0`, so even a `1px` difference counts. The Bookshelf demo shows what a wider tolerance does."
    fallback: "The tiles sit in a regular grid. Each row is as tall as its tallest tile, so gaps open below the shorter ones. The layout select does nothing. Safari 26.4 to 27.1 has grid lanes but not `fit-tolerance`, so a lane less than `1em` shorter can lose to the next lane in turn."
    height: 400
    controls:
      - { type: range, prop: --lanes, label: Lanes, min: 2, max: 5, value: 3 }
      - { type: select, prop: --layout, label: display, options: [grid-lanes, grid], value: grid-lanes }
  - slug: use-case
    title: Recipe board
    kind: use-case
    description: "Saved recipes have notes of very different lengths. With `grid-lanes`, a short card no longer leaves a hole beside a long one. `repeat(auto-fill, minmax())` works as it does in grid, so the lane width sets how many lanes fit. Tab follows the HTML, and the cards stay close to that order, because each one goes into the shortest lane."
    fallback: "The cards sit in a regular grid. Each card in a row stretches to the height of the tallest one. Tab follows the same order."
    height: 560
    controls:
      - { type: range, prop: --lane, label: Lane width, min: 7, max: 16, step: 0.5, value: 11, unit: rem }
      - { type: range, prop: --gap, label: gap, min: 0.25, max: 1.5, step: 0.25, value: 0.75, unit: rem }
  - slug: bookshelf
    title: Bookshelf
    kind: creative
    description: "With `grid-template-rows` instead of `grid-template-columns`, the lanes run across, like shelves. This is the brick wall style. Each book goes onto the shelf with the most room left. `fit-tolerance` sets how close two shelves must be to count as a tie. On a tie, the book goes onto the next tied shelf after the one the last book used, so the numbers keep their order. With `0`, only the emptiest shelf counts. With `infinite`, every shelf ties, and the books simply take turns."
    fallback: "The books fill each shelf from the left, in HTML order, and wrap to the next shelf. The controls do nothing. Safari 26.4 to 27.1 has grid lanes but not `fit-tolerance`, so the shelves always use the default tolerance and the `fit-tolerance` select does nothing."
    height: 470
    controls:
      - { type: select, prop: --tolerance, label: fit-tolerance, options: ["0", normal, 3rem, infinite], value: normal }
      - { type: range, prop: --shelves, label: Shelves, min: 2, max: 4, value: 3 }
  - slug: photo-wall
    title: Photo wall
    kind: creative
    description: "The first photo spans more than one lane with `grid-column: span`, as it would in a grid. The other photos then pack around it. Make the hero photo wider, or change the number of lanes. The span is capped at the lane count, so the photo never needs more lanes than there are."
    fallback: "Multi-column layout builds a similar wall, but the photos run down each column instead of across. The hero photo stays one column wide."
    height: 840
    controls:
      - { type: range, prop: --hero, label: Hero photo span, min: 1, max: 3, value: 2 }
      - { type: range, prop: --lanes, label: Lanes, min: 2, max: 4, value: 3 }
  - slug: coin-stacks
    title: Coin stacks
    kind: creative
    description: "Each coin drops onto the lowest stack. The stacks set `fit-tolerance: 0`. At the default `1em`, stacks less than `16px` apart would tie, and the coins would just take turns. The container is flipped upside down, so the lanes grow up from the table. Lanes follow the writing direction, so with `direction: rtl` the first coin lands on the right."
    fallback: "The coins sit in rows of a regular grid, from the bottom up. Each row is as tall as its thickest coin. Safari 26.4 to 27.1 has grid lanes but not `fit-tolerance`, so the coins take turns instead of picking the lowest stack."
    height: 320
    controls:
      - { type: range, prop: --stacks, label: Stacks, min: 2, max: 6, value: 4 }
      - { type: select, prop: --direction, label: direction, options: [ltr, rtl], value: ltr }
related: [grid, subgrid, multi-column, reading-flow, aspect-ratio]
further:
  - { title: "WebKit: Introducing CSS Grid Lanes", url: "https://webkit.org/blog/17660/introducing-css-grid-lanes/" }
  - { title: "WebKit: Field Guide to Grid Lanes", url: "https://gridlanes.webkit.org/" }
  - { title: "WebKit: When will CSS Grid Lanes arrive?", url: "https://webkit.org/blog/17758/when-will-css-grid-lanes-arrive-how-long-until-we-can-use-it/" }
  - { title: "CSS Grid Layout Level 3", url: "https://drafts.csswg.org/css-grid-3/" }
  - { title: "WebKit demos: Grid Lanes", url: "https://webkit.org/demos/grid3/" }
---

Grid lanes is the layout most people call masonry. Items of different heights pack into columns with no gaps, like bricks in a wall or photos on a pinboard. Before grid lanes, this needed a script or a multi-column trick that ran down each column.

Turn it on with `display: grid-lanes`, then define the lanes with the grid properties you already know:

```css
.board {
  display: grid-lanes;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}
```

### How the browser places each item

The browser takes the items in HTML order. Each one goes to the top of the lane that is shortest at that moment. Then the next item looks again. So the lanes stay close in height, and a short item never leaves a hole beside a tall one.

The lanes are real grid tracks. `repeat()`, `minmax()`, `fr`, line names and `grid-column: span 2` all work as they do in grid. An item can also go into a lane you choose, with `grid-column: 3`.

### Waterfall and brick

Set `grid-template-columns`, and the lanes are columns that grow down the page. The spec calls this the waterfall style. Set `grid-template-rows` instead, and the lanes are rows that grow across. That is the brick wall style, and the bookshelf demo uses it.

### fit-tolerance

Two lanes are often only a few pixels apart. If the browser always picked the shortest one, items would jump back and forth for no visible reason. `fit-tolerance` sets how close two lanes must be to count as a tie:

```css
.board {
  fit-tolerance: 2rem;
}
```

- `normal` is the default. It means `1em` in grid lanes.
- A length, such as `0` or `3rem`, sets the tie distance. With `0`, only the shortest lane counts.
- `infinite` makes every lane a tie, so the items take turns, whatever the heights.

On a tie, the item goes into the first tied lane after the one the last item used. That keeps the order moving forward.

The property was first called `item-tolerance`, then `flow-tolerance`. The CSS Working Group later renamed it `fit-tolerance`. Safari 27.2 accepts `fit-tolerance` and `flow-tolerance` as the same property. Use `fit-tolerance`, the name in the current spec.

### Keyboard and screen readers

Tab and screen readers follow the HTML, as in any grid. Because each item goes into the shortest lane, the visual order usually stays close to the HTML order. Spanning items, explicit placement and a large `fit-tolerance` can pull items out of that order. Keep the HTML in the order people read it. If the items have no natural order, the spec suggests `reading-flow` to let the browser follow the layout instead.

### The older masonry syntax

Early drafts used `grid-template-rows: masonry`, and some guides still show it. Safari 27.2 doesn't accept it. Write `display: grid-lanes`, and test it with `@supports (display: grid-lanes)`.

### Plan for other browsers

Only Safari supports grid lanes so far. `display: grid-lanes` arrived in Safari 26.4, and `fit-tolerance` in Safari 27.2. Put a plain layout before it, and other browsers keep that one:

```css
.wall {
  display: grid;
  display: grid-lanes;
  grid-template-columns: repeat(3, 1fr);
}
```

A regular grid leaves gaps under short items, but everything stays readable. Multi-column layout, with `columns: 3`, gets closer to the look, but its items run down each column. The photo wall demo uses it as the fallback. Don't put `var()` inside the `display` value without an `@supports` check. A browser without grid lanes then drops the whole declaration at computed time, and the box becomes `display: inline`.

---
title: "::scroll-button()"
syntax:
  - { text: "::scroll-button", kind: value }
  - { text: "(", kind: punctuation }
  - { text: inline-end, kind: value }
  - { text: ")", kind: punctuation }
webFeature: scroll-buttons
summary: "Give any scroll container its own previous and next buttons in CSS. The browser makes them real buttons. Each press scrolls by most of a view, and a button turns disabled when its end is reached. You style them, and you name them in `content`."
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::scroll-button
supports: "selector(::scroll-button(*))"
tags: [css, scrolling, carousels, selectors]
names: ["::scroll-button()"]
audiences: [ux]
demos:
  - slug: basics
    title: Buttons for any scroller
    kind: basics
    description: "A plain list that scrolls sideways gets two buttons from `::scroll-button(inline-start)` and `::scroll-button(inline-end)`. The text after the slash in `content` names each button. A button turns `:disabled` at its end, and a dashed edge shows it. Switch `direction` to `rtl`. The logical buttons swap sides, and the list starts from the right."
    fallback: "The list scrolls sideways with a normal scrollbar, and there are no buttons. `direction` still flips the list."
    height: 136
    controls:
      - { type: select, prop: --direction, label: direction, options: [ltr, rtl], value: ltr }
  - slug: use-case
    title: Tea carousel
    kind: use-case
    description: "A carousel that follows the APG carousel pattern: a named section with `aria-roledescription=\"carousel\"`, and slides that say \"1 of 6\". The scroll buttons are its previous and next controls. They sit in the heading row, so they never cover a slide. Change Slides in view, and watch how far a press goes. Chrome scrolls most of a view, then settles on a snap point. So with two slides in view a press moves one slide, and with three it moves two."
    fallback: "The slides scroll sideways with a normal scrollbar, and there are no buttons. Slides in view still sets how many slides fit."
    height: 320
    controls:
      - { type: range, prop: --per-view, label: Slides in view, min: 1, max: 3, value: 2 }
  - slug: treasure-map
    title: Island map
    kind: creative
    description: "The map scrolls both ways, so it gets all four buttons: `up`, `down`, `left` and `right`. They are grid items of the explorer, so `grid-template-areas` lays them out as a direction pad above the map, where they never cover it. Tab reaches scroll buttons before the scroller, so the pad comes first on screen too. At the top-left corner, the north and west buttons start disabled. Make the buttons bigger."
    fallback: "The map scrolls both ways with normal scrollbars, and there is no direction pad. Button size changes nothing."
    height: 444
    controls:
      - { type: range, prop: --size, label: Button size, min: 44, max: 64, step: 4, value: 44, unit: px }
  - slug: jukebox
    title: Jukebox
    kind: creative
    description: "The song list scrolls up and down, so it uses `::scroll-button(up)` and `::scroll-button(down)`. The buttons are grid items of the jukebox, so `grid-row` puts them beside the list. Change Rows in view. A press always moves one window of songs, whatever its height."
    fallback: "The songs scroll up and down with a normal scrollbar, and there are no keys. Rows in view still sets the height of the window."
    height: 305
    controls:
      - { type: range, prop: --rows, label: Rows in view, min: 2, max: 5, value: 3 }
  - slug: moon-timeline
    title: Moon timeline
    kind: creative
    description: "The buttons are flex items next to the timeline, so `order` places them. Split puts one at each end. Grouped puts both before the timeline, like a toolbar, which matches the order Tab reaches them. Change the event width, and a press moves past more or fewer events."
    fallback: "The timeline scrolls sideways with a normal scrollbar, and there are no buttons. Event width still works, and the Buttons select changes nothing."
    height: 212
    controls:
      - { type: range, prop: --spacing, label: Event width, min: 8, max: 16, step: 1, value: 11, unit: rem }
      - { type: select, prop: --buttons, label: Buttons, options: [split, grouped], value: split }
related: [scroll-markers, column-pseudo, scroll-snap, overscroll-behavior, alt-text-generated-content]
further:
  - { title: "CSS Overflow Level 5: scroll buttons", url: "https://drafts.csswg.org/css-overflow-5/#scroll-buttons" }
  - { title: "Chrome for Developers: Carousels with CSS", url: "https://developer.chrome.com/blog/carousels-with-css" }
  - { title: "APG: Carousel pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/" }
---

`::scroll-button()` creates a button that scrolls its scroll container. Pick a direction in the brackets, and give the button a name:

```css
.track::scroll-button(inline-start) {
  content: "" / "Previous slide";
}

.track::scroll-button(inline-end) {
  content: "" / "Next slide";
}
```

A button exists only once `content` is set. The text after the slash is the button's accessible name. Draw the arrow with a background image or a border, so screen readers hear only the name.

### Directions

- `inline-start` and `inline-end` follow the writing direction, so they swap sides in right-to-left text.
- `block-start` and `block-end` scroll up and down in horizontal writing.
- `left`, `right`, `up` and `down` are physical.
- `*` selects every scroll button of the container, which suits shared styles.

Each press scrolls by most of the scrollport. In Chrome 159, the spice list, which has no snap points, moves about nine tenths of its view. With scroll snapping, the scroll then settles on a snap point, and that can fall short of a full view. The tea carousel moves one slide per press when two are in view.

### Where the buttons go

The buttons are generated next to the scroller, not inside it, so they don't scroll away. They take part in the parent's layout. In a flex or grid parent, they are items, so `order`, `grid-row` or `grid-area` can place them. With `position: absolute`, they place against the nearest positioned ancestor. Keep them clear of the content, or give the content room, so a button never covers text.

### States

A button matches `:disabled` when its end is reached. Show that with more than color, such as a dashed edge. `:focus-visible` and `:hover` work as on any button.

### Keyboard and screen readers

In Chrome 159 the buttons are real buttons in the accessibility tree, with the names from `content`. Tab reaches the enabled buttons before the scroller, and Enter or Space presses them. A disabled button leaves the Tab order.

There is one gap. When a focused button turns disabled at the end, Chrome drops focus to the page. The carousel guidance says to move focus somewhere useful instead. CSS can't move focus, so each demo here has a short script that moves it to the scroller.

The carousel use case follows the APG carousel pattern. It has a named section with `aria-roledescription="carousel"`, and each slide is a group named with its position, such as "2 of 6". The pattern asks for previous and next buttons, and scroll buttons are those buttons.

### Plan for other browsers

Only Chrome and Edge support scroll buttons. Without them, the scroller still scrolls, so keep its scrollbar there. Hide the scrollbar only inside `@supports selector(::scroll-button(*))`. Put any layout room for the buttons inside that block too, so other browsers don't get an empty gap.

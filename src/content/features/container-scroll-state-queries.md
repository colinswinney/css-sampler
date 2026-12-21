---
title: Scroll-state queries
syntax:
  - { text: "@container", kind: property }
  - { text: " ", kind: punctuation }
  - { text: scroll-state, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "stuck: top", kind: value }
  - { text: ")", kind: punctuation }
webFeature: container-scroll-state-queries
summary: Style an element by the scroll state of its container. A query can ask whether a sticky element is stuck, whether a scroller has more content in a direction, which way it last scrolled, or whether a snap target is snapped. No scroll listeners and no script.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container
supports: "@container scroll-state(scrolled: none) or (not scroll-state(scrolled: none))"
tags: [css, scrolling, container-queries]
names: ["scroll-state()", "@container"]
audiences: [ux, engineering]
demos:
  - slug: basics
    title: Stuck headings
    kind: basics
    description: "Each letter heading sits in a sticky wrapper with `container-type: scroll-state`. A query on that wrapper asks whether it is stuck, and the heading inside lights up. Scroll the contacts. Then switch the query to `stuck: bottom`, which never matches here, because the headings stick to the top. With `stuck: none`, the rule flips, and only the headings that are not stuck light up."
    fallback: "The headings still stick to the top, because `position: sticky` works everywhere. None of them lights up, whatever query you pick."
    height: 400
    controls:
      - { type: select, prop: --when, label: Light up when stuck is, options: [top, bottom, none], value: top }
  - slug: use-case
    title: A title bar that steps aside
    kind: use-case
    description: "A reading app hides its title bar while you read down, and brings it back the moment you scroll up. The article is the scroll-state container. `scroll-state(scrolled: bottom)` matches when the last scroll went down. Compare it with `scrollable: top`, which hides the bar whenever you are away from the top, in either direction."
    fallback: The title bar stays in place at the top the whole time. The article reads the same.
    height: 420
    controls:
      - { type: select, prop: --hide, label: Hide the bar, options: [scrolling-down, away-from-top, never], value: scrolling-down }
  - slug: postcards
    title: Postcard rack
    kind: creative
    description: "Each postcard is a snap target and a scroll-state container. `scroll-state(snapped: x)` matches the card that the rack has snapped to, and `not scroll-state(snapped: x)` matches every other card. One container query joins `style()` and `scroll-state()` with and, so the Lift control picks which test applies. A lift is only a visual hint, so it never means a card is chosen."
    fallback: All the postcards stay tilted the same way, and none of them lifts. The rack still snaps.
    height: 400
    controls:
      - { type: select, prop: --lift, label: Lift, options: [snapped, others], value: snapped }
      - { type: range, prop: --tilt, label: Tilt, min: 0, max: 10, value: 5, unit: deg }
  - slug: treasure-map
    title: Treasure map
    kind: creative
    description: "The map's `::before` and `::after` are sticky shadows at its top and bottom. Each one asks the map itself whether it can scroll that way, with `scroll-state(scrollable: top)` and `scrollable: bottom`. A shadow shows only while there is more map beyond its edge. Make the map tall enough to fit, and both shadows go away."
    fallback: No shadows appear at either end. The scrollbar still shows that the map scrolls.
    height: 440
    controls:
      - { type: range, prop: --depth, label: Shadow depth, min: 0.5, max: 2.5, step: 0.25, value: 1.25, unit: rem }
      - { type: range, prop: --map-height, label: Map height, min: 10, max: 34, value: 16, unit: rem }
  - slug: deep-sea
    title: Deep sea fish
    kind: creative
    description: "The fish points down while you scroll down, and up while you scroll up, through `scroll-state(scrolled: bottom)` and `scrolled: top`. Switch it to `scrollable`, and it points toward the water you have not seen yet. It points down at the surface, up at the sea floor, and swims level in between."
    fallback: The fish swims level the whole way down. The depth markers still show how deep you are.
    height: 420
    controls:
      - { type: select, prop: --watch, label: The fish follows, options: [scrolled, scrollable], value: scrolled }
related: [container-queries, container-style-queries, sticky-positioning, scroll-snap, scroll-snap-events, scroll-driven-animations, scroll-markers]
further:
  - { title: "MDN: Using container scroll-state queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Conditional_rules/Container_scroll-state_queries" }
  - { title: "Chrome for Developers: CSS scroll-state()", url: "https://developer.chrome.com/blog/css-scroll-state-queries" }
  - { title: "CSS Conditional Rules Level 5: scroll-state container features", url: "https://drafts.csswg.org/css-conditional-5/#scroll-state-container" }
---

A scroll-state query is a container query that asks about scrolling. First, make an element a scroll-state container. Then query it with `scroll-state()`:

```css
.header {
  position: sticky;
  top: 0;
  container: header / scroll-state;
}

@container header scroll-state(stuck: top) {
  .header-inner {
    box-shadow: 0 4px 8px rgb(0 0 0 / 0.2);
  }
}
```

Like every container query, the rules style the container's descendants, not the container itself. So the sticky wrapper is the container, and the element inside it changes. Name your containers, because scroll-state containers often nest.

### Four questions you can ask

- `stuck` asks whether a sticky element is stuck to an edge: `top`, `bottom`, `left`, `right`, the logical `block-start` and so on, or `none`. Put it on the sticky element.
- `scrollable` asks whether the scroller can scroll further toward an edge. `scrollable: top` means there is content above. Put it on the scroller.
- `scrolled` asks which way the scroller last scrolled. `scrolled: bottom` means the last scroll went down. Put it on the scroller.
- `snapped` asks whether a snap target is snapped, on an axis such as `x`, `y`, `inline` or `block`. Put it on the snap target.

A scroller's own `::before` and `::after` can query the scroller they belong to. That makes scroll shadows possible with no extra markup.

### Keep the hints visual

A scroll state is not in the accessibility tree. So use these queries for visual hints, such as a shadow or a lift. Never use a snapped item as the way to pick an option, and keep every item readable whether or not it matches.

Scrollers need keyboard access too. Give a scroller with no focusable content `tabindex="0"`, a role such as `region` and a name.

When a stuck element changes size, the browser's scroll anchoring can push it out of the stuck state again, and it flickers. Set `overflow-anchor: none` on the sticky element's parent to stop it.

### Plan for other browsers

Only Chrome and Edge support scroll-state queries so far. Firefox and Safari drop the `container-type` value and the whole `@container` block. Write the default look outside the queries, and let the queries add to it. A sticky header still sticks, and a snap carousel still snaps. Only the extra styling is missing.

To test for support, use `@supports (container-type: scroll-state)`. That test passes from Chrome 133, but the `scrolled` query arrived in Chrome 144. A query the browser doesn't know never matches, so in Chrome 133 to 143 a `scrolled` rule does nothing.

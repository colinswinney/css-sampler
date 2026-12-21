---
title: cross-document view transitions
syntax:
  - { text: "@view-transition", kind: property }
  - { text: " { ", kind: punctuation }
  - { text: "navigation", kind: property }
  - { text: ": ", kind: punctuation }
  - { text: "auto", kind: value }
  - { text: " }", kind: punctuation }
webFeature: cross-document-view-transitions
summary: Animate from one page to the next on a normal link click, with no single-page app. Both pages opt in with one CSS rule, and named elements morph across the navigation.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition
supportsScript: "'CSSViewTransitionRule' in window"
tags: [css, animation, navigation]
names: ["@view-transition"]
audiences: [motion, ux]
demos:
  - slug: basics
    title: Two pages, one rule
    kind: basics
    description: "Follow the link and the frame loads a new page at `?view=2`. The page cross-fades, and the photo, title and site name move to their new places, because they have the same `view-transition-name` on both pages. Use the back button too: a traversal runs the transition as well. The duration and the easing apply to the next navigation. A short script reads the query string to pick the view. The new page starts with focus at the top, as after any link. Back to the trailhead returns focus to the link you followed."
    fallback: "Without cross-document view transitions, the next page replaces the old one at once. The links, the focus and the back button work the same. The duration and the easing change nothing. Chrome 126, Edge 126, Safari 18.2 and Firefox 162 support them. Firefox 144 to 161 support view transitions inside one page, but not across pages. This page was tested in Firefox 159, not 162."
    height: 472
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 3, step: 0.1, value: 0.6, unit: s }
      - { type: select, prop: --easing, label: Easing, options: [ease-in-out, linear, ease-out, "cubic-bezier(0.3, 1.6, 0.5, 1)"], value: ease-in-out }
  - slug: use-case
    title: List to detail
    kind: use-case
    description: "Each tea in the list is a link to its own page. The cup and the name carry a name that is unique to that tea, such as `cup-sencha`. The tea page gives its big cup the same name, so the small cup grows into it. Back to all teas, or the back button, shrinks it again. The Back link names the tea in its URL, such as `?focus=assam`, so focus returns to the tea you opened. The back button keeps the browser's own focus behavior. Names wait holds back the names, so the cups move first. Both controls apply to the next navigation."
    fallback: "Without cross-document view transitions, each page replaces the last at once. The Back link still returns focus to the tea you opened, and the back button keeps the browser's own focus behavior. Duration and Names wait change nothing. Chrome 126, Edge 126, Safari 18.2 and Firefox 162 support these transitions. This page was tested in Firefox 159, not 162."
    height: 416
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 3, step: 0.1, value: 0.6, unit: s }
      - { type: range, prop: --delay, label: Names wait, min: 0, max: 1, step: 0.1, value: 0, unit: s }
  - slug: slides
    title: Slides that know the way
    kind: creative
    description: "Each slide is a page at `?slide=1` to `?slide=4`. On the new page, the `pagereveal` event reads the slide you came from in `navigation.activation`, adds a forward or backward type to the transition, and `:active-view-transition-type()` picks the keyframes. Next slides left, Previous slides right, and the back button follows the same rule. Slide distance sets how far the slides travel, as a share of their width. Both controls apply to the next navigation."
    fallback: "Without cross-document view transitions, the next slide replaces the last at once. Slide distance and Duration change nothing. Chrome 126, Edge 126 and Safari 18.2 support these transitions and their types. Safari 18.2 to 26.1 have no `navigation.activation`, so they show a plain cross-fade and Slide distance changes nothing. Firefox 162 supports these transitions too. This page was tested in Firefox 159, not 162."
    height: 344
    controls:
      - { type: range, prop: --distance, label: Slide distance, min: 10, max: 100, step: 10, value: 100, unit: "%" }
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 2, step: 0.1, value: 0.5, unit: s }
  - slug: paint-chips
    title: Paint chips
    kind: creative
    description: "Pick a chip to open a wall painted in that color. The old page stays still, and the new page grows out of the chip you clicked, with a `clip-path` animation on `::view-transition-new(root)`. The old page saves the link's position, and the new page sets it as the center of the reveal before it first paints. The back button reveals from the middle of the frame. Back to the chart returns focus to the chip you opened. Pick the shape of the reveal and how long it takes."
    fallback: "Without cross-document view transitions, the wall replaces the chart at once. The shape and the duration change nothing. Chrome 126, Edge 126, Safari 18.2 and Firefox 162 support these transitions. This page was tested in Firefox 159, not 162."
    height: 400
    controls:
      - { type: select, prop: --shape, label: Reveal shape, options: [circle, diamond, blinds], value: circle }
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 3, step: 0.1, value: 0.8, unit: s }
  - slug: chess
    title: A game, one page per move
    kind: creative
    description: "A seven-move game where every move is its own page. Each piece has a `view-transition-name`, such as `w-q` for the white queen, so the piece that moves glides to its new square. The taken pawn fades out. Step back with Previous move or the back button, and the move plays in reverse. The new page reads the move you came from in `navigation.activation`, and Lift sets how far that piece rises on the way. Both controls apply to the next move."
    fallback: "Without cross-document view transitions, each position replaces the last at once. Duration and Lift change nothing. Chrome 126, Edge 126 and Safari 18.2 support these transitions. Safari 18.2 to 26.1 have no `navigation.activation`, so the pieces glide but none lifts, and Lift changes nothing. Firefox 162 supports these transitions too. This page was tested in Firefox 159, not 162."
    height: 508
    controls:
      - { type: range, prop: --duration, label: Duration, min: 0.2, max: 2, step: 0.1, value: 0.6, unit: s }
      - { type: range, prop: --lift, label: Lift, min: 1, max: 2, step: 0.1, value: 1.4 }
related: [view-transitions, view-transition-class, active-view-transition, navigation, link-rel-expect, view-transitions-element-scoped]
further:
  - { title: "CSS View Transitions Level 2 spec", url: "https://drafts.csswg.org/css-view-transitions-2/" }
  - { title: "MDN: pagereveal event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/pagereveal_event" }
  - { title: "Chrome for Developers: Cross-document view transitions", url: "https://developer.chrome.com/docs/web-platform/view-transitions/cross-document" }
---

A same-document view transition starts when a script calls `startViewTransition()`. A cross-document one starts from a normal navigation, such as a link click, a form submit or the back button. The browser snapshots the old page, loads the new one, and animates between them. Both pages must be on the same origin.

### Opt in on both pages

```css
@view-transition {
  navigation: auto;
}
```

Put this rule on every page that should animate. Without it on both the old and the new page, the navigation happens at once. Everything else works as in a same-document transition. Elements with the same `view-transition-name` on both pages morph, and the rest of the page cross-fades.

### Each demo is one file

The demos on this page link to their own URL with a query string, such as `?view=2`. CSS can't read the URL, so a short script reads it and shows the matching view. The navigation happens inside the demo's frame, so the browser's back button steps through it too.

Each view is a new document, so nothing set by script on the old page survives. As the old page leaves, its `pageswap` listener saves the demo's control values in `sessionStorage`, and the new page applies them before it first paints.

### Focus after a navigation

A new page starts with focus at the top, so a screen reader starts at the start of the content. Only a Back link moves focus. It names the item you came from in its own URL, such as `?focus=assam`, and the list focuses that item on load. The browser's back button keeps the browser's own focus behavior.

### The two page events

- `pageswap` fires on the old page just before it goes. It can see where the navigation leads.
- `pagereveal` fires on the new page before its first frame. Add transition types here, such as `forward` and `backward`, then style them with `:active-view-transition-type()`.

On a real site, register the `pagereveal` listener early, in a script in the `head`, so it runs before the first frame. `navigation.activation` tells the new page where the navigation came from. It is part of the Navigation API, which Safari added in 26.2, so check that it exists before you use it.

### Plan for other browsers

A browser without support ignores `@view-transition` and navigates as normal, which is a safe result. To respect reduced motion, set `navigation: none` inside a `prefers-reduced-motion: reduce` block, as these demos do.

The new page should be ready before the browser takes its snapshot. Keep critical CSS in the head. `<link rel="expect" href="#id" blocking="render">` holds the first frame until an element has been parsed.

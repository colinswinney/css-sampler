---
title: scroll-triggered animations
syntax:
  - { text: animation-trigger, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: "--seen play-once", kind: value }
  - { text: ";", kind: punctuation }
webFeature: scroll-triggered-animations
summary: Start a normal, timed CSS animation when an element scrolls into a range, and choose what happens when it scrolls back out. It does the job of an `IntersectionObserver` with two CSS properties.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-trigger
supports: "(timeline-trigger: --t view()) and (animation-trigger: --t play)"
tags: [css, animation, scrolling]
names: ["animation-trigger", "timeline-trigger"]
audiences: [motion]
demos:
  - slug: basics
    title: The trigger zone
    kind: basics
    description: "Each card has a timeline trigger on its own view timeline, with the range `contain`. The inset shrinks the box at the top and bottom, and the dashed lines show the result. When a card sits fully between the lines, the trigger runs the first action. When it leaves, the trigger runs the second. The default, `play-once`, has only one action, so each card rises the first time and then stays. The rise takes 0.6 seconds however fast you scroll. Move the inset and the lines move at once. Pick other actions, and the line under the box says what they do on the next trigger. With reduced motion, the cards stay in place."
    fallback: "Without triggers, every card stays in place with no motion, and the dashed lines don't show. The inset and the actions change nothing, and the line under the box says the cards stay in place. Chrome 146 and Edge 146 support triggers. Safari 26 and Firefox 159 support scroll-driven animations, but not triggers."
    height: 378
    controls:
      - { type: range, prop: --inset, label: Zone inset, min: 0, max: 30, step: 5, value: 20, unit: "%" }
      - { type: select, prop: --actions, label: Actions, options: [play-once, play-forwards play-backwards, replay none, play pause], value: play-once }
  - slug: use-case
    title: Back to top
    kind: use-case
    description: "The Back to top button appears once you scroll past the header. The article is the trigger. Its range runs from the top of the box down to the dashed line, so the trigger turns on as soon as the article's top crosses the line. Then the button plays its entrance forward. Scroll back up and it plays backward and hides. While hidden, it is also out of the tab order. Move the line, and the button waits for a longer or shorter scroll. With reduced motion, the button fades instead of rising."
    fallback: "Without triggers, the button shows the whole time, and the dashed line doesn't show. The line position changes nothing. Chrome 146 and Edge 146 support triggers. Safari and Firefox do not."
    height: 374
    controls:
      - { type: range, prop: --line, label: Line position, min: 5, max: 30, step: 5, value: 20, unit: "%" }
  - slug: street-lamps
    title: Street lamps
    kind: creative
    description: "A street that scrolls sideways, so each lamp's trigger uses `view(inline)`. A lamp switches on when it stands fully between the dashed lines and off when it leaves. Each lamp has `trigger-scope`, because trigger names are global and the last lamp would otherwise win. Narrow the zone and fewer lamps fit inside it. Pick a light color. A change of color is not motion, so the lamps also switch with reduced motion."
    fallback: "Without triggers, every lamp stays off and the dashed lines don't show. The zone inset and the light color change nothing. Chrome 146 and Edge 146 support triggers. Safari and Firefox do not."
    height: 346
    controls:
      - { type: range, prop: --inset, label: Zone inset, min: 0, max: 35, step: 5, value: 30, unit: "%" }
      - { type: color, prop: --light, label: Light color, value: "#ffd76a" }
  - slug: passport
    title: Passport stamps
    kind: creative
    description: "Each page starts with no stamp. When the top of the page crosses the dashed line, the stamp comes down hard and lands. The actions are `replay` and `none`. So the stamp lands again each time the page comes back, and leaving does nothing. The stamp only repeats the city and date on the page, so it is hidden from screen readers and nothing is lost before it lands. Move the line to stamp the pages sooner or later. Change the ink color of every stamp. With reduced motion, the stamps are already on the pages."
    fallback: "Without triggers, every stamp is already on its page, with no motion, and the dashed line doesn't show. The line position changes nothing. The ink color still works. Chrome 146 and Edge 146 support triggers. Safari and Firefox do not."
    height: 358
    controls:
      - { type: range, prop: --line, label: Line position, min: 30, max: 90, step: 5, value: 70, unit: "%" }
      - { type: color, prop: --ink, label: Ink color, value: "#831843" }
  - slug: highlighter
    title: Highlighter poem
    kind: creative
    description: "A marker highlights each line of the poem when the line sits fully between the dashed lines. The action is `play-once`, so a line gets its highlight only the first time. `steps()` moves the marker about one letter at a time, and the duration is the line length divided by the speed. The words stay readable the whole time, because only the highlight behind them animates. Change the inset, and the lines move at once. Change the speed before you scroll to a new line. With reduced motion, every line is already highlighted."
    fallback: "Without triggers, every line is already highlighted, and the dashed lines don't show. The inset and the speed change nothing. Chrome 146 and Edge 146 support triggers. Safari and Firefox do not."
    height: 342
    controls:
      - { type: range, prop: --inset, label: Zone inset, min: 0, max: 35, step: 5, value: 15, unit: "%" }
      - { type: range, prop: --speed, label: Letters per second, min: 4, max: 40, step: 2, value: 18 }
related: [scroll-driven-animations, intersection-observer, container-scroll-state-queries, view-transitions]
further:
  - { title: "CSS Animation Triggers spec", url: "https://drafts.csswg.org/animation-triggers-1/" }
  - { title: "MDN: timeline-trigger", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/timeline-trigger" }
  - { title: "Chrome for Developers: CSS scroll-triggered animations", url: "https://developer.chrome.com/blog/scroll-triggered-animations" }
---

A scroll-triggered animation is a normal CSS animation with a duration in seconds. Scrolling only starts it, and once it starts, it runs on the clock. A scroll-driven animation is different: its progress follows the scroll position, so it stops when you stop scrolling.

### Two parts: a trigger and an animation

`timeline-trigger` creates a named trigger on a scroll or view timeline. `animation-trigger` connects an animation to that name and lists two actions:

```css
.card {
  timeline-trigger: --seen view() contain;
  animation: slide-in 0.6s ease-out both;
  animation-trigger: --seen play-forwards play-backwards;
}
```

The trigger turns on when the card is inside its range and turns off when it leaves. The first action runs on the way in, the second on the way out. Other actions are `play`, `play-once`, `pause`, `reset`, `replay` and `none`.

### Ranges and scope

The range uses the same names as scroll-driven animations, such as `contain`, `cover`, or `entry 100% exit 0%`. A second range after a slash keeps the trigger on until the element leaves that wider range. Insets in `view()` move the range edges, which the demos show as dashed lines.

Trigger names are global, so the last element that declares a name wins. When one rule gives the same name to many elements, add `trigger-scope` to each one. The trigger and the animation can sit on different elements.

### Keep content readable before the trigger

With a `both` fill, the `from` keyframe applies before the trigger fires. So `opacity: 0` or a zero width hides the content until the visitor scrolls to the right place, and some never do. Start from a state that people can still read, such as a small move or a color change that keeps the contrast. Only decorative extras should appear from nothing.

### Plan for other browsers

Put the animation inside `@supports (timeline-trigger: --t view())`. Without that guard, a browser with no triggers plays every animation once on page load, out of sight. With the guard, the content just shows in its final state.

Put motion inside `@media (prefers-reduced-motion: no-preference)`. A change of color or opacity is not motion, so it can stay for everyone.

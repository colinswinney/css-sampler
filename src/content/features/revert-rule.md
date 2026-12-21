---
title: revert-rule
syntax:
  - { text: color, kind: property }
  - { text: ": ", kind: punctuation }
  - { text: var, kind: function }
  - { text: "(", kind: punctuation }
  - { text: "--accent", kind: value }
  - { text: ", ", kind: punctuation }
  - { text: revert-rule, kind: value }
  - { text: ");", kind: punctuation }
webFeature: revert-rule
summary: Ignore one declaration, as if its rule were not there. The value comes from whichever rule would win next, in the same layer or below it. That makes it a fallback that never repeats a value. Put it in `var()`, `attr()` or `if()`, and a rule can step aside when its condition is not met.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule
supports: "(color: revert-rule)"
tags: [css, cascade]
names: ["revert-rule"]
audiences: [engineering]
demos:
  - slug: basics
    title: How far back
    kind: basics
    description: "Four rules set the background of the marked text. The select changes the last one. With `pink`, it sets a color. With `rule`, it uses `revert-rule`, which goes back one rule, to the earlier rule in the same layer. With `layer`, it uses `revert-layer`, which skips the whole layer, to `@layer base`. With `origin`, it uses `revert`, which skips every author style, to the browser's yellow. Then change the earlier rule's color."
    fallback: "Without `revert-rule`, the browser drops the declaration for rule, and the mark keeps the earlier rule's color. That looks the same as with support, and the other options still work. Chrome and Edge before 148 and Safari before 27 show this. The select also needs container style queries, which arrived in Chrome 111, Firefox 151 and Safari 18. Without them, the select does nothing, and the mark always shows the earlier rule's color. Firefox 150 shows this even though it supports `revert-rule`. The earlier rule's color control works everywhere."
    height: 264
    controls:
      - { type: select, prop: --last, label: Last rule, options: [pink, rule, layer, origin], value: rule }
      - { type: color, prop: --earlier, label: Earlier rule, value: "#b8e6c9" }
  - slug: use-case
    title: Theme hook with no fallback value
    kind: use-case
    description: "A theme can set `--plan-accent` to recolor every plan's border. The default theme does not set it. Then `var(--plan-accent, revert-rule)` ignores the hook rule, and each plan keeps the border from its own rule, so the featured plan stays orange. A plain fallback, such as `var(--plan-accent, gray)`, would make every plan gray. Switch the theme."
    fallback: "Without `revert-rule`, the default theme turns every border the color of the text, and the featured plan loses its orange. The ocean and forest themes still work. The themes also need container style queries, which arrived in Chrome 111, Firefox 151 and Safari 18. Firefox 150 supports `revert-rule` but not style queries. There, every plan keeps its own border, and the theme select does nothing. Firefox before 150 has neither, so every border takes the text color for every theme."
    height: 235
    controls:
      - { type: select, prop: --theme, label: Theme, options: [default, ocean, forest], value: default }
  - slug: traffic-light
    title: Traffic light
    kind: creative
    description: "Each lamp has one rule with `if()`. The rule lights the lamp for its own signals. For any other signal, `if()` returns `revert-rule`, and the rule steps aside. The lamp then gets the unlit color from the `.lamp` rule that every lamp shares. No lamp has to repeat that color. Pick a signal, then change the unlit color."
    fallback: "Every lamp stays unlit, and the unlit color still works. This demo also needs `if()`. web-features lists it only for Chrome and Edge 137 and later. Firefox, and Safari versions without `if()`, show this fallback, even when they support `revert-rule`. The caption needs container style queries, which arrived in Chrome 111, Firefox 151 and Safari 18. Without them, the caption reads A traffic light for every signal. Chrome and Edge 137 to 147 have `if()` but not `revert-rule`, so a lamp that is off loses its fill and shows the dark case behind it."
    height: 303
    controls:
      - { type: select, prop: --signal, label: Signal, options: [stop, ready, go, slow], value: stop }
      - { type: color, prop: --unlit, label: Unlit color, value: "#3a3b42" }
  - slug: flower-bed
    title: Flower bed
    kind: creative
    description: "A flower can name its color in `data-bloom`. `attr(data-bloom type(<color>), revert-rule)` reads it. A missing attribute, or a name that is not a CSS color such as periwinkle, falls back to `revert-rule`. Then the bed's color from the earlier rule shows. Pick the bed's color."
    fallback: "Every flower takes the bed's color. The color control still works. This demo also needs typed `attr()`, which Chrome and Edge 133 and Firefox 155 support. web-features lists no Safari version with typed `attr()`."
    height: 220
    controls:
      - { type: color, prop: --bed, label: Bed color, value: "#9b5de5" }
  - slug: chameleon
    title: Chameleon
    kind: creative
    description: "The chameleon copies the color of what it sits on, with `color: var(--blend, revert-rule)`. Leaves, flowers and rocks set `--blend`. A branch does not, so `revert-rule` ignores that rule, and the chameleon shows its own skin color from the earlier rule. Move it, then pick its skin color and put it on the branch."
    fallback: "Without `revert-rule`, the chameleon turns the color of the text on a branch, and the skin color control does nothing. On a leaf, a flower or a rock, it still copies the color. Chrome and Edge before 148 and Safari before 27 show this. The perches also need container style queries, which arrived in Chrome 111, Firefox 151 and Safari 18. Without them, the chameleon always sits on the brown branch, and the perch select does nothing. Firefox 150 supports `revert-rule`, so there the skin color control still works on the branch. Firefox before 150 has neither, so the chameleon takes the text color."
    height: 260
    controls:
      - { type: select, prop: --perch, label: Perch, options: [leaf, flower, rock, branch], value: leaf }
      - { type: color, prop: --skin, label: Skin color, value: "#4a8f2a" }
related: [revert-value, cascade-layers, custom-properties, if, attr, container-style-queries, unset-value]
further:
  - { title: "MDN: revert-rule", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/revert-rule" }
  - { title: "CSS Cascading and Inheritance Level 5: revert-rule", url: "https://drafts.csswg.org/css-cascade-5/#revert-rule-keyword" }
---

`revert-rule` is a CSS-wide keyword, like `inherit` or `revert`. It tells the browser to ignore the declaration, as if its rule were not there. The cascade then picks the value from the next rule that sets the property:

```css
p {
  color: blue;
}

p.special {
  color: revert-rule;
  border: 1px solid;
}
```

The special paragraph is blue, from the `p` rule. Its border still applies, because `revert-rule` only affects the declaration it is in.

Written like this, `revert-rule` does the same as deleting the line. It earns its place inside `var()`, `attr()` or `if()`, where a rule can step aside only when its condition fails. The section below shows how.

### How far back each keyword goes

- `revert-rule` skips one rule. The next rule may be in the same layer.
- `revert-layer` skips the whole cascade layer.
- `revert` skips every author style, back to the browser's own styles.

The basics demo puts all three side by side.

### A fallback that never repeats a value

In `var()`, `revert-rule` is the fallback for a custom property that nobody set:

```css
.pricing .plan {
  border-color: var(--plan-accent, revert-rule);
}
```

If the theme sets `--plan-accent`, every plan uses it. If not, each plan keeps the border its own rule gave it. A fallback such as `gray` would hide the color of the featured plan.

It works the same way as the fallback of `attr()`, when the attribute is missing or invalid. In `if()`, it can be the `else` branch. The CSS spec gives that example:

```css
.apply-sharp {
  border-radius: if(style(--mode: sharp): 0px; else: revert-rule);
}
```

### Custom properties can't hold it

`--choice: revert-rule` does not store the keyword. It applies to `--choice` itself, and gives `--choice` the value from the earlier rule. So a control can't pass `revert-rule` through `var()`. The basics demo uses a style query to switch between rules instead.

### Plan for other browsers

Chrome 148, Firefox 150 and Safari 27 support `revert-rule`. In an older browser, a plain `revert-rule` declaration is dropped, so the earlier rule wins anyway. That is the same result.

Inside `var()`, the declaration always parses. In an older browser, `revert-rule` from a variable is then an invalid value, and the property acts as if you had set it to `unset`. A browser that doesn't know `if()` or typed `attr()` drops the whole declaration instead, so the earlier rule wins. Test the case where the condition fails.

Most demos here also use container style queries to read the controls. Chrome 111, Firefox 151 and Safari 18 support them. Firefox 150 has `revert-rule` but not style queries, so some controls do nothing there.

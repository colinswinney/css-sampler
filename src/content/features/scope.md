---
title: "@scope"
syntax:
  - { text: "@scope", kind: property }
  - { text: " (", kind: punctuation }
  - { text: .card, kind: value }
  - { text: ") ", kind: punctuation }
  - { text: to, kind: value }
  - { text: " (", kind: punctuation }
  - { text: .slot, kind: value }
  - { text: ")", kind: punctuation }
webFeature: scope
summary: Style one part of the page and nothing outside it. `@scope` picks a root element, and it can stop at a lower limit, so a component's styles never reach the content nested inside it. When two scoped rules tie on specificity, the one with the nearer root wins.
mdn: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope
supports: "@scope (body)"
tags: [css, cascade, components]
names: ["@scope"]
audiences: [engineering]
demos:
  - slug: basics
    title: Stop at the slot
    kind: basics
    description: "The card's rules sit in `@scope (.card) to (.slot)`. They set the card's border, its font, and turn its link into a button. The comment inside `.slot` is the lower limit, so it keeps its own plain look. Set the end to nothing, and the card's styles reach the comment too. Change the hue as well."
    fallback: The card and the comment both keep their plain look, and both links stay underlined text. The controls change nothing.
    height: 420
    controls:
      - { type: select, prop: --end, label: Scope ends at, options: [.slot, nothing], value: .slot }
      - { type: range, prop: --hue, label: Hue, min: 0, max: 360, value: 265 }
  - slug: use-case
    title: Nested themes
    kind: use-case
    description: "Each button takes the opposite color scheme from its panel. The panels nest light, dark, then light again. With `@scope (.light)` and `@scope (.dark)`, the nearest theme root wins. With plain descendant selectors, both rules match the inner button with the same specificity, so the later rule wins. That button then blends into its light panel. Switch the rules."
    fallback: Every button takes its panel's own colors, so it blends in. The text on each button stays readable.
    height: 480
    controls:
      - { type: select, prop: --rules, label: Theme rules, options: ["@scope", descendant], value: "@scope" }
  - slug: posters
    title: Gig posters
    kind: creative
    description: "Each poster holds its own `<style>` block with `@scope` and no selector. The scope root is then the style element's parent, so each block styles only its own poster. All three posters use the same class names, `.band`, `.date` and `.venue`, and no rule leaks into the next poster. Open the `demo.html` panel to see the style blocks. Turn on the unscoped copy to add the third poster's rules again, with no `@scope`. They leak into every poster: each band gets a `>` sign, and the dates turn monospace. Where a poster's own scope sets the same property, such as its background, that rule still wins, because a scoped rule beats an unscoped one of the same specificity."
    fallback: The posters lose their own looks. All three show the same plain style, and the text stays readable. With the unscoped copy on, all three take the third poster's red look.
    height: 400
    controls:
      - { type: select, prop: --copy, label: Unscoped copy, options: ["off", "on"], value: "off" }
      - { type: range, prop: --tilt, label: Tilt, min: -8, max: 8, value: 3, unit: "" }
  - slug: explorer
    title: Pick a scope
    kind: creative
    description: "Each box is a class: `.galaxy`, `.star`, `.planet` or `.moon`. Pick a scope, and every box it reaches gets a solid border and a highlighted fill. The root is in scope. A lower limit is not, and neither is anything inside it. Compare `(.star)` with `(.star) to (.moon)`."
    fallback: No box lights up, whatever scope you pick. Every box keeps its dashed border.
    height: 440
    controls:
      - { type: select, prop: --scope, label: Scope, options: ["(.galaxy)", "(.star)", "(.planet)", "(.galaxy) to (.planet)", "(.star) to (.moon)"], value: "(.star) to (.moon)" }
  - slug: midas
    title: Midas touch
    kind: creative
    description: "Everything in King Midas's study turns to gold, through `@scope (.room)`. A lower limit protects the glass case. Limits are exclusive, so `to (.case)` keeps the case and its contents safe. With `to (.case > *)`, the limit moves to the case's children, so the case frame turns gold but its contents don't. Move the shine too."
    fallback: Nothing turns to gold. Every object keeps its plain gray tile.
    height: 420
    controls:
      - { type: select, prop: --stop, label: Midas stops at, options: [.case, ".case > *", nothing], value: .case }
      - { type: range, prop: --shine, label: Shine, min: 10, max: 90, value: 40, unit: "" }
related: [cascade-layers, nesting, has, container-style-queries, light-dark, shadow-dom]
further:
  - { title: "Chrome for Developers: Limit the reach of your selectors with @scope", url: "https://developer.chrome.com/docs/css-ui/at-scope" }
  - { title: "MDN: :scope", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope" }
  - { title: "CSS Cascading and Inheritance Level 6: scoped styles", url: "https://drafts.csswg.org/css-cascade-6/#scope-atrule" }
---

`@scope` limits a group of rules to one part of the page. The selector in brackets picks the scope root. The rules inside then match only the root and the elements inside it:

```css
@scope (.card) {
  :scope {
    border-color: navy;
  }

  a {
    background: navy;
    color: white;
  }
}
```

`:scope` matches the root itself. A selector without `:scope` matches elements inside the root, as if you wrote `.card a`.

### Stop at a lower limit

Add `to` and a second selector to set a lower limit. The rules stop at that element, and they don't reach anything inside it. People call this a donut scope, because the scope has a hole in it:

```css
@scope (.card) to (.slot) {
  p {
    font-family: Georgia, serif;
  }
}
```

The limit is exclusive, so the `.slot` element itself is out of scope. To style the limit element but not its contents, write `to (.slot > *)`.

A `:not()` selector can't do the same job well. `.card p:not(.slot p)` breaks as soon as one card sits inside another card's slot.

### The nearer root wins

Two scoped rules can match the same element with the same specificity. The cascade then picks the rule whose root is nearer to the element in the DOM. Source order only decides when the roots are equally near. This makes `@scope` a good fit for themes that nest:

```css
@scope (.light) {
  .invert { color-scheme: dark; }
}

@scope (.dark) {
  .invert { color-scheme: light; }
}
```

With `.light .invert` and `.dark .invert` instead, an element that matches both gets the rule that comes last.

### Scope a style block to its parent

Leave out the selector, and the scope root is the parent of the `<style>` element. A component can then carry its own styles in its markup:

```html
<article class="poster">
  <style>
    @scope {
      .band { font-size: 2rem; }
    }
  </style>
  <p class="band">The Static Hums</p>
</article>
```

### Specificity

The root selector adds nothing to the specificity of the rules inside. `@scope (#main) { p {} }` has the specificity of `p` alone. `:scope` counts as one class.

### Plan for other browsers

Every current browser supports `@scope`. An older browser drops the whole block, rules and all. So write the base styles outside the block, and let `@scope` add to them. The page then stays readable without it.

The demos on this page also switch their scopes with container style queries. Firefox added those in version 151, after `@scope` in 146. So Firefox 146 to 150 shows the fallback in the basics, nested themes, Pick a scope and Midas touch demos. The posters keep their own looks there, but the unscoped copy does nothing.

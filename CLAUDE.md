@AGENTS.md

## Project

CSS Sampler is a static Astro site of CSS and HTML feature demos. It covers experimental features, features new to Baseline, and older, widely available features that can do something interesting. It deploys to GitHub Pages under the `/css-sampler` base path, so build every internal link with `url()` from `src/lib/url.ts`.

## Browser support

- **Site UI:** Baseline widely available features, plus newer CSS as progressive enhancement. The site must stay usable when an enhancement is missing. Example: `corner-shape` on cards falls back to rounded corners.
- **Demos:** Use the featured feature natively. Do not polyfill it, because the demo exists to show the real thing. Every demo must stay readable without support, and its `fallback` field must say what those users see.

## Demos

- Each feature has one basics demo, one use case and three creative demos.
- Every demo has at least one control (range, select or color) that changes the featured CSS, so people can experiment. The demo theme switch does not count.

- One fragment per file in `src/demos/<feature>/<slug>.html`: a `<style>` block, then markup, then an optional `<script>`. The one exception: an `@scope` demo with no selector may put `<style data-scoped>` blocks inside its markup, because the scope root is the style element's parent.
- No external requests or dependencies inside a demo.
- Use HTML and CSS wherever they can do the job. If a demo needs a script, open it with a `/** Why JavaScript: ... */` comment that says what HTML and CSS can't do. The build fails without it, and the feature page shows the reason next to the demo.
- Text contrast at least 7:1, targets at least 44×44px, visible `:focus-visible` styles.
- Put motion inside `@media (prefers-reduced-motion: no-preference)`. View transition demos are the exception: they turn animations off in a `@media (prefers-reduced-motion: reduce)` block, because only `animation: none` stops the browser's default cross-fade. A cross-document demo may set `@view-transition { navigation: none }` in that block instead.
- Interactive demos follow the matching ARIA Authoring Practices pattern.
- Demos model accessibility best practice, because visitors copy them. Never put meaningful text in CSS `content`. Show a computed number in an `<output>` that a short script fills.

## Dependencies

npm here only installs versions older than about a week. Pin to a version that meets that rule if the newest one fails to install.


## Content schema changes

After editing `src/content.config.ts`, the dev server can keep the old schema and drop new fields. Stop it, delete `.astro` and `node_modules/.astro`, then start it again.

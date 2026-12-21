# CSS Sampler

Live demos of what CSS and HTML can do: experimental features, features new to Baseline, and older features that every browser supports. Each feature gets the basics, a real use case and three creative demos. Each demo also says what users see in browsers without support.

Site: <https://colinswinney.github.io/css-sampler/>

## Run it locally

```sh
npm install
npm run dev
```

Then open <http://localhost:4321/css-sampler/>.

## Add a feature

1. Find the feature's ID in the [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/). The site reads Baseline status and browser versions from that ID.
2. Create `src/content/features/<id>.md`. Copy an existing file for the frontmatter. The schema lives in `src/content.config.ts`. `supports` takes an `@supports` condition. An HTML feature, such as an attribute, can't be tested that way, so give `supportsScript` instead: a JavaScript expression, such as `'switch' in HTMLInputElement.prototype`. List the feature's real CSS or HTML names in `names`, such as `anchor()` and `position-area`. The home page search matches every name, and the list view sorts by the first one. Pick one or more `audiences` from `design`, `ux`, `motion` and `engineering`.
3. Create one HTML file per demo in `src/demos/<id>/<slug>.html`. Aim for one basics demo, one use case and three creative demos, each with a descriptive slug. A demo file is a fragment: one `<style>` block, then the markup. The site splits it into the CSS and HTML panels and wraps it in a full page at `/demos/<id>/<slug>.html`. A demo of `@scope` with no selector may also put `<style data-scoped>` blocks inside its markup, because the scope root is the style element's parent. The site leaves those blocks in place and shows them in the HTML panel.
4. Run `npm run dev` and check the page in light and dark themes.

### Demo controls

A demo lists `controls` in the frontmatter: `range`, `select` or `color`. Every demo needs at least one. Each control sets a custom property on the demo's `:root`, so the demo CSS should give that property a default value. The first declaration of that property in the demo CSS is the one the CSS panel and the CodePen export update.

```yaml
controls:
  - { type: range, prop: --radius, label: Radius, min: 0, max: 60, value: 32, unit: px }
  - { type: select, prop: --shape, label: Shape, options: [round, bevel, scoop], value: bevel }
```

### Related features

List web-features IDs under `related` in the frontmatter. Each one shows its name, description and Baseline status. It links to its page on this site when one exists, and to webstatus.dev when it doesn't.

## Ideas for later

- Sort the home page by feature name or Baseline status, once there are enough features to need it.

## Support data

Baseline badges come from the [`web-features`](https://github.com/web-platform-dx/web-features) package. Update the package to refresh every badge.

Feature pages also load the [`baseline-status`](https://github.com/web-platform-dx/baseline-status) widget, which fetches live data from webstatus.dev. The badge from `web-features` shows until the widget loads, and it comes back if the fetch fails.

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages with `.github/workflows/deploy.yml`.

[![npm version](https://badge.fury.io/js/svelte-map-leaflet.svg)](https://badge.fury.io/js/svelte-map-leaflet)

# Svelte Map leaflet

This project implements the Leaflet library to manipulate maps in the form of reactive Svelte components.

## What is Leaflet?

Leaflet is the leading open-source JavaScript library for mobile-friendly interactive maps. It has all the mapping features most developers ever need.
Leaflet is designed with simplicity, performance and usability in mind. It works efficiently across all major desktop and mobile platforms, can be extended with lots of plugins, has a beautiful, easy to use and well-documented API and a simple, readable source code that is a joy to contribute to.

Link of Leaflet library: https://leafletjs.com/index.html

## Documentation

For more info see the Documentation: https://github.com/imIfOu/svelte-map-leaflet/wiki

## Requirements

- Node.js **>= 22**
- Svelte **5.x**
- Leaflet **1.9.x** (installed automatically as a peer dependency by npm)

## Getting Started

Install the module:

```sh
npm i svelte-map-leaflet
```

Import the Leaflet global CSS:

```svelte
import 'leaflet/dist/leaflet.css';
```

### Example of usage

```svelte
<script>
	import 'leaflet/dist/leaflet.css'; // Don't forget to declare leaflet css
	import { Map, TileLayer, Marker, Popup } from 'svelte-map-leaflet';

	const mapOptions = { center: [40.6852119, -74.0788838], zoom: 10 };
	const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
	const markerLatLng = [40.6852119, -74.0788838];
	const popupMessage = 'Statue of Liberty National Monument';

	let mapComponent = $state();

	function onMapClick(event) {
		console.log('map clicked at', event.latlng);
	}
</script>

<div class="map">
	<Map options={mapOptions} events={{ click: onMapClick }} bind:this={mapComponent}>
		<TileLayer url={tileUrl} />
		<Marker latLng={markerLatLng}>
			<Popup>{popupMessage}</Popup>
		</Marker>
	</Map>
</div>

<style>
	.map {
		height: 400px;
		width: 400px;
	}
</style>
```

Children are rendered with Svelte 5 snippets: anything placed between a component's tags is its content (for example a `<Popup>` inside a `<Marker>`).

### Events

Leaflet events are passed as an `events` object mapping event names to handlers:

```svelte
<Marker latLng={markerLatLng} events={{ click: (event) => console.log(event) }} />
```

### Accessing the Leaflet instance

Every component exposes a `getInstance()` method. Use `bind:this` to call it:

```svelte
<script>
	let mapComponent = $state();
	// mapComponent.getInstance() returns the Leaflet map (L.Map).
</script>

<Map bind:this={mapComponent}>...</Map>
```

## Components

| Component | Description |
| --- | --- |
| `Map` | Leaflet map container |
| `TileLayer` | Raster tile layer (supports WMS with `wms={true}`) |
| `Marker` | Marker, with optional `Icon` / `DivIcon` children |
| `Popup`, `ToolTip` | Overlays bound to a parent layer, or opened on the map |
| `Icon`, `DivIcon` | Custom marker icons |
| `Circle`, `Polygon`, `Polyline`, `Rectangle` | Vector layers (`Circle` renders a `circleMarker` when `marker={true}`) |
| `LayerGroup`, `FeatureGroup`, `GeoJson` | Layer groups (`GeoJson` rebuilds its content when `data` changes) |
| `ImageOverlay`, `SvgOverlay`, `VideoOverlay` | Image / SVG / video overlays |
| `Control`, `Zoom`, `Scale`, `Attribution`, `Layers` | Map controls |
| `BaseLayer`, `Overlay` | Entries for the `Layers` control |

## Development

```sh
npm install
npm run storybook       # component stories with hot reload (http://localhost:6006)
npm run build-storybook # static Storybook build into storybook-static/
npm run build           # build the publishable package into dist/
npm run check           # svelte-check (0 errors, 0 warnings)
npm test                # unit tests (Vitest + @testing-library/svelte, jsdom)
npm run test:watch      # unit tests in watch mode
npm run watch           # rebuild dist/ on every change to src/
```

## Storybook

Stories live in `src/stories/` (Svelte CSF, Storybook 11, `@storybook/svelte-vite`).
Every component has stories with controls for its main props — centre, zoom,
tile provider, colours, radii, positions — plus generic views in
`Views` (basic map, markers with popups, layers control, vectors, GeoJSON,
and an interactive map where clicking adds markers).

Shared helpers: `MapCanvas.svelte` (a map with a tile layer, used by most
stories) and `data.js` (Paris sample data, tile providers, GeoJSON sample).
Leaflet's CSS is imported in `.storybook/preview.js`, and stories import the
library by its package name (`svelte-map-leaflet`), resolved to `src/` by an
alias in `vite.config.js` / `.storybook/main.js`, so changes to `src/` are
reflected immediately with HMR. The static build (`storybook-static/`) is
git-ignored. It is deployed to GitHub Pages at
https://imifou.github.io/svelte-map-leaflet/ by the
`Deploy Storybook to GitHub Pages` workflow (`.github/workflows/deploy-storybook.yml`),
which runs on every push to `master` and can also be run manually.

## Testing

Unit tests live in `tests/` (one file per component group, plus `tests/lib/` for
the `EventManager`, `Layer` / `DivOverlay` and `Control` helpers). They run with
[Vitest](https://vitest.dev/) and
[@testing-library/svelte](https://testing-library.com/docs/svelte-testing-library/intro)
in jsdom.

Leaflet is mocked in a targeted way (`tests/mocks/leaflet.js`, wired through
the Vitest alias for `leaflet`): no real map, no DOM panes, no network tiles.
Tests assert that each component calls the right Leaflet factory with the
right arguments, adds its layer to the map / group / layers control, updates
it through its setters when props change, and cleans it up on destroy
(`remove`, `off`, `unbindPopup` / `unbindTooltip`, `removeLayer`, …). Error
cases are covered too: components used outside a `<Map>`, a layer factory
returning nothing, a map that is not initialized yet, and `Icon` / `DivIcon`
used outside a `Marker`.

## Breaking changes in 0.6.0 (from 0.5.0)

- **Svelte 5 is now required.** Components use runes (`$state`, `$derived`, `$effect`, `$props`).
  `createEventDispatcher`, `on:` directives and `<slot>` are gone.
- **Events are now an object, not an array.** Before: `events={['click']}` with `on:click={...}` on the
  component. After: `events={{ click: (event) => ... }}`. Passing an array logs a warning and is ignored.
- **Slots are now snippets.** Content is still written between the component tags
  (`<Marker>...</Marker>`), but it is rendered with Svelte 5 `{@render children()}`.
- **Leaflet and Svelte are peer dependencies.** They are installed automatically by npm, but projects
  must use Leaflet `^1.9.4` and Svelte `^5.0.0`.
- **Build tooling changed.** Rollup 2 and the deprecated `rollup-plugin-*` packages are replaced by
  [`svelte-package`](https://svelte.dev/docs/kit/packaging) (build) and Vite, with Storybook 11
  (`@storybook/svelte-vite`) replacing the former Vite demo app. The published
  package now ships `dist/` with per-component `.svelte` files and generated `.d.ts` declarations.
  The UMD bundle (`dist/index.js` as UMD) is gone; the package is ESM-only.
- **`Circle` with `marker={true}` now renders a `circleMarker`.** In 0.5.0 the logic was inverted
  (`marker={true}` created a geographic circle). This is a bug fix, but it changes rendering for
  existing users of that prop.
- **Minimum Node.js version is 22** (required by `@sveltejs/package` 3).

## Bug fixes in 0.6.0

- `BaseLayer` / `Overlay` passed their arguments to Leaflet in the wrong order
  (`addBaseLayer(name, layer)` instead of `addBaseLayer(layer, name)`), so layers registered in the
  `Layers` control were broken. Fixed.
- `Attribution` default position was misspelled `botttomright`; it is now `bottomright`.
- `DivOverlay` (Popup / ToolTip) logged a leftover debug message (`console.warn('dzad', ...)`),
  never subscribed to Leaflet events, and could crash on destroy. Removed the debug output,
  subscribed the events, and made destroy idempotent and guarded.
- `Layer.destroyLayer()` could throw when the layer was never mounted, was in a group, or was
  registered in a layers control (it always called `removeFrom(map)`). Destroy is now idempotent:
  layers are removed from their group / control, and only removed from the map if they were added
  directly to it.
- `Icon` and `DivIcon` crashed when used outside a `Marker` (`getMarker()` undefined) and mutated
  the caller's `options` object. Both are now guarded, and `DivIcon` copies `options` instead of
  mutating them.
- `Marker`'s default icon URLs pointed to Leaflet 1.7.1 images on the CDN; they now point to 1.9.4.
- Components used outside a `<Map>` previously failed with a cryptic error; they now throw a clear
  message (`This component must be used inside a <Map> component.`).
- `GeoJson` ignored changes to its `data` prop; it now rebuilds its content when `data` changes.

import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,s as n,w as r}from"./iframe-CUuiTefq.js";function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n.h1,{id:`svelte-map-leaflet`,children:`svelte-map-leaflet`}),`
`,(0,o.jsx)(n.p,{children:`Leaflet maps as reactive Svelte 5 components.`}),`
`,(0,o.jsx)(n.h2,{id:`usage`,children:`Usage`}),`
`,(0,o.jsx)(n.pre,{children:(0,o.jsx)(n.code,{className:`language-svelte`,children:`<script>
	import 'leaflet/dist/leaflet.css';
	import { Map, TileLayer, Marker, Popup } from 'svelte-map-leaflet';

	const mapOptions = { center: [48.8566, 2.3522], zoom: 12 };
	const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
<\/script>

<div class="map">
	<Map options={mapOptions}>
		<TileLayer url={tileUrl} />
		<Marker latLng={[48.8566, 2.3522]}>
			<Popup>Paris</Popup>
		</Marker>
	</Map>
</div>

<style>
	.map {
		height: 400px;
		width: 100%;
	}
</style>
`})}),`
`,(0,o.jsx)(n.h2,{id:`stories`,children:`Stories`}),`
`,(0,o.jsxs)(n.ul,{children:[`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`Map / TileLayer`}),` — the map container and its base layers, with several tile providers.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`Marker / Popup / ToolTip / Icon / DivIcon`}),` — markers and their overlays.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`Circle / Polygon / Polyline / Rectangle`}),` — vector layers.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`Zoom / Scale / Attribution / Layers / Control`}),` — map controls.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`LayerGroup / FeatureGroup / GeoJson`}),` — layer groups.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`ImageOverlay / SvgOverlay / VideoOverlay`}),` — overlays.`]}),`
`,(0,o.jsxs)(n.li,{children:[(0,o.jsx)(n.strong,{children:`Views`}),` — generic, reusable examples: a basic map, markers with popups,
a layers control, vectors, GeoJSON, and an interactive map (click to add
markers, recenter button).`]}),`
`]}),`
`,(0,o.jsx)(n.p,{children:`Every story exposes the component's main props as controls, so you can
change the centre, zoom, colours, radii and positions live.`})]})}function a(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,o.jsx)(n,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=r(),n()})))()}s();export{a as default};
<script module>
	import preview from '../../.storybook/preview';
	import {
		TileLayer,
		Marker,
		Popup,
		ToolTip,
		Circle,
		Polygon,
		Zoom,
		Scale,
		Attribution,
		Layers,
		BaseLayer,
		Overlay,
		LayerGroup,
		GeoJson
	} from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import InteractiveMap from './InteractiveMap.svelte';
	import { OSM_URL, CARTODB_LIGHT_URL, PARIS_SPOTS, PARIS_GEOJSON } from './data.js';

	const { Story } = preview.meta({
		title: 'Views',
		component: MapCanvas,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } }
		},
		args: { latitude: 48.8566, longitude: 2.3522, zoom: 12 }
	});
</script>

<Story name="Basic Map">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom} />
	{/snippet}
</Story>

<Story name="Markers and Popups">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			{#each PARIS_SPOTS as spot (spot.name)}
				<Marker latLng={spot.latLng}>
					<Popup>{spot.name}</Popup>
					<ToolTip>{spot.name}</ToolTip>
				</Marker>
			{/each}
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Layers Control">
	{#snippet template(args)}
		<MapCanvas
			latitude={args.latitude}
			longitude={args.longitude}
			zoom={args.zoom}
			tileUrl=""
			mapOptions={{ zoomControl: false }}
		>
			<Layers>
				<BaseLayer>
					<TileLayer name="OpenStreetMap" url={OSM_URL} />
				</BaseLayer>
				<BaseLayer>
					<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
				</BaseLayer>
				<Overlay>
					<LayerGroup name="Landmarks">
						{#each PARIS_SPOTS as spot (spot.name)}
							<Marker latLng={spot.latLng} />
						{/each}
					</LayerGroup>
				</Overlay>
			</Layers>
			<Zoom />
			<Scale />
			<Attribution />
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Vectors">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Circle latLng={[48.86, 2.35]} radius={600} />
			<Polygon
				latLngs={[
					[48.87, 2.34],
					[48.87, 2.36],
					[48.85, 2.36]
				]}
			/>
			<Marker latLng={[48.8566, 2.3522]}>
				<Popup>Paris</Popup>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="GeoJson">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<GeoJson data={PARIS_GEOJSON} />
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Interactive (click to add markers)">
	{#snippet template(args)}
		<InteractiveMap latitude={args.latitude} longitude={args.longitude} zoom={args.zoom} />
	{/snippet}
</Story>

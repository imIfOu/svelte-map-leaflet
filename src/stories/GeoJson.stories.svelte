<script module>
	import preview from '../../.storybook/preview';
	import { GeoJson } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_GEOJSON } from './data.js';

	const POINTS_ONLY = {
		type: 'FeatureCollection',
		features: PARIS_GEOJSON.features.filter((f) => f.geometry.type === 'Point')
	};

	const { Story } = preview.meta({
		title: 'GeoJson',
		component: GeoJson,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			showPolygon: { control: 'boolean' },
			color: { control: 'color' }
		},
		args: { zoom: 12, showPolygon: true, color: '#3388ff' }
	});
</script>

<Story name="Paris Landmarks">
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<GeoJson
				data={args.showPolygon ? PARIS_GEOJSON : POINTS_ONLY}
				style={{ color: args.color }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Points Only" args={{ showPolygon: false }}>
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<GeoJson
				data={args.showPolygon ? PARIS_GEOJSON : POINTS_ONLY}
				style={{ color: args.color }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

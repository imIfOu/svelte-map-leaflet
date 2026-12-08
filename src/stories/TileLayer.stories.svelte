<script module>
	import preview from '../../.storybook/preview';
	import { TileLayer } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { OSM_URL, CARTODB_LIGHT_URL, CARTODB_DARK_URL } from './data.js';

	const { Story } = preview.meta({
		title: 'TileLayer',
		component: TileLayer,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			url: {
				control: { type: 'select' },
				options: [OSM_URL, CARTODB_LIGHT_URL, CARTODB_DARK_URL]
			},
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			zIndex: { control: { type: 'range', min: 1, max: 10, step: 1 } },
			wms: { control: 'boolean' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			url: OSM_URL,
			opacity: 1,
			zIndex: 1,
			wms: false
		}
	});
</script>

<Story name="OpenStreetMap">
	{#snippet template(args)}
		<MapCanvas
			latitude={args.latitude}
			longitude={args.longitude}
			zoom={args.zoom}
			tileUrl=""
		>
			<TileLayer url={args.url} opacity={args.opacity} zIndex={args.zIndex} />
		</MapCanvas>
	{/snippet}
</Story>

<Story name="CartoDB Dark" args={{ url: CARTODB_DARK_URL }}>
	{#snippet template(args)}
		<MapCanvas
			latitude={args.latitude}
			longitude={args.longitude}
			zoom={args.zoom}
			tileUrl=""
		>
			<TileLayer url={args.url} opacity={args.opacity} zIndex={args.zIndex} />
		</MapCanvas>
	{/snippet}
</Story>

<Story name="WMS Overlay" args={{ latitude: 37.8, longitude: -96, zoom: 4 }}>
	{#snippet template(args)}
		<MapCanvas
			latitude={args.latitude}
			longitude={args.longitude}
			zoom={args.zoom}
			tileUrl={OSM_URL}
		>
			<TileLayer
				url="https://ahocevar.com/geoserver/wms"
				wms={true}
				opacity={args.opacity}
				options={{ layers: 'topp:states', format: 'image/png', transparent: true }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

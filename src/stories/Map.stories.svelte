<script module>
	import preview from '../../.storybook/preview';
	import { Map, TileLayer } from 'svelte-map-leaflet';
	import { OSM_URL, CARTODB_LIGHT_URL, CARTODB_DARK_URL } from './data.js';

	const { Story } = preview.meta({
		title: 'Map',
		component: Map,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			tileUrl: {
				control: { type: 'select' },
				options: [OSM_URL, CARTODB_LIGHT_URL, CARTODB_DARK_URL]
			},
			zoomControl: { control: 'boolean' },
			scrollWheelZoom: { control: 'boolean' },
			dragging: { control: 'boolean' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			tileUrl: OSM_URL,
			zoomControl: true,
			scrollWheelZoom: true,
			dragging: true
		}
	});
</script>

<Story name="Paris">
	{#snippet template(args)}
		<div style="height: 400px; width: 100%;">
			<Map
				options={{
					center: [args.latitude, args.longitude],
					zoom: args.zoom,
					zoomControl: args.zoomControl,
					scrollWheelZoom: args.scrollWheelZoom,
					dragging: args.dragging
				}}
			>
				<TileLayer url={args.tileUrl} />
			</Map>
		</div>
	{/snippet}
</Story>

<Story
	name="Lille"
	args={{ latitude: 50.6292, longitude: 3.0573, zoom: 13 }}
>
	{#snippet template(args)}
		<div style="height: 400px; width: 100%;">
			<Map
				options={{
					center: [args.latitude, args.longitude],
					zoom: args.zoom,
					zoomControl: args.zoomControl,
					scrollWheelZoom: args.scrollWheelZoom,
					dragging: args.dragging
				}}
			>
				<TileLayer url={args.tileUrl} />
			</Map>
		</div>
	{/snippet}
</Story>

<Story name="No Tile Layer" args={{ tileUrl: '' }}>
	{#snippet template(args)}
		<div style="height: 400px; width: 100%; background: #aad3df;">
			<Map
				options={{
					center: [args.latitude, args.longitude],
					zoom: args.zoom,
					zoomControl: args.zoomControl,
					scrollWheelZoom: args.scrollWheelZoom,
					dragging: args.dragging
				}}
			/>
		</div>
	{/snippet}
</Story>

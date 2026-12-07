<script module>
	import preview from '../../.storybook/preview';
	import {
		Layers,
		BaseLayer,
		Overlay,
		TileLayer,
		Marker,
		LayerGroup
	} from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { OSM_URL, CARTODB_LIGHT_URL, CARTODB_DARK_URL } from './data.js';

	const POSITIONS = ['topleft', 'topright', 'bottomleft', 'bottomright'];

	const { Story } = preview.meta({
		title: 'Layers',
		component: Layers,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			position: { control: { type: 'select' }, options: POSITIONS },
			collapsed: { control: 'boolean' }
		},
		args: { position: 'topright', collapsed: true }
	});
</script>

<Story name="Base Layers and Overlay">
	{#snippet template(args)}
		<MapCanvas tileUrl="" mapOptions={{ zoomControl: false }}>
			<Layers position={args.position} options={{ collapsed: args.collapsed }}>
				<BaseLayer>
					<TileLayer name="OpenStreetMap" url={OSM_URL} />
				</BaseLayer>
				<BaseLayer>
					<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
				</BaseLayer>
				<BaseLayer>
					<TileLayer name="CartoDB Dark" url={CARTODB_DARK_URL} />
				</BaseLayer>
				<Overlay>
					<LayerGroup name="Markers">
						<Marker latLng={[48.8566, 2.3522]} />
						<Marker latLng={[48.8584, 2.2945]} />
					</LayerGroup>
				</Overlay>
			</Layers>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Expanded" args={{ collapsed: false }}>
	{#snippet template(args)}
		<MapCanvas tileUrl="" mapOptions={{ zoomControl: false }}>
			<Layers position={args.position} options={{ collapsed: args.collapsed }}>
				<BaseLayer>
					<TileLayer name="OpenStreetMap" url={OSM_URL} />
				</BaseLayer>
				<BaseLayer>
					<TileLayer name="CartoDB Light" url={CARTODB_LIGHT_URL} />
				</BaseLayer>
				<Overlay>
					<LayerGroup name="Markers">
						<Marker latLng={[48.8566, 2.3522]} />
					</LayerGroup>
				</Overlay>
			</Layers>
		</MapCanvas>
	{/snippet}
</Story>

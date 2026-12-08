<script module>
	import preview from '../../.storybook/preview';
	import { LayerGroup, Marker, Popup } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_SPOTS } from './data.js';

	const { Story } = preview.meta({
		title: 'LayerGroup',
		component: LayerGroup,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			zIndex: { control: { type: 'range', min: 1, max: 10, step: 1 } }
		},
		args: { zoom: 12, zIndex: 1 }
	});
</script>

<Story name="Paris Landmarks">
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<LayerGroup zIndex={args.zIndex}>
				{#each PARIS_SPOTS as spot (spot.name)}
					<Marker latLng={spot.latLng}>
						<Popup>{spot.name}</Popup>
					</Marker>
				{/each}
			</LayerGroup>
		</MapCanvas>
	{/snippet}
</Story>

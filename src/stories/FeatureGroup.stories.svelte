<script module>
	import preview from '../../.storybook/preview';
	import { FeatureGroup, Marker, Circle } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_SPOTS } from './data.js';

	const { Story } = preview.meta({
		title: 'FeatureGroup',
		component: FeatureGroup,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			color: { control: 'color' }
		},
		args: { zoom: 12, color: '#3388ff' }
	});
</script>

<Story name="Markers and Circle">
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<FeatureGroup style={{ color: args.color }}>
				{#each PARIS_SPOTS as spot (spot.name)}
					<Marker latLng={spot.latLng} />
				{/each}
				<Circle latLng={[48.8566, 2.3522]} radius={800} />
			</FeatureGroup>
		</MapCanvas>
	{/snippet}
</Story>

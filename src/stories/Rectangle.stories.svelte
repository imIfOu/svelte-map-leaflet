<script module>
	import preview from '../../.storybook/preview';
	import { Rectangle } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_BOUNDS } from './data.js';

	const { Story } = preview.meta({
		title: 'Rectangle',
		component: Rectangle,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			color: { control: 'color' },
			fillColor: { control: 'color' },
			fillOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			weight: { control: { type: 'range', min: 1, max: 10, step: 1 } }
		},
		args: {
			zoom: 12,
			color: '#3388ff',
			fillColor: '#3388ff',
			fillOpacity: 0.2,
			weight: 3
		}
	});
</script>

<Story name="Paris Bounds">
	{#snippet template(args)}
		<MapCanvas latitude={48.8566} longitude={2.3522} zoom={args.zoom}>
			<Rectangle
				bounds={PARIS_BOUNDS}
				style={{
					color: args.color,
					fillColor: args.fillColor,
					fillOpacity: args.fillOpacity,
					weight: args.weight
				}}
			/>
		</MapCanvas>
	{/snippet}
</Story>

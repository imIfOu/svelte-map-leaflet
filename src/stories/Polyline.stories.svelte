<script module>
	import preview from '../../.storybook/preview';
	import { Polyline } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const ROUTE = [
		[48.8584, 2.2945],
		[48.8606, 2.3376],
		[48.853, 2.3499],
		[48.8867, 2.3431]
	];

	const { Story } = preview.meta({
		title: 'Polyline',
		component: Polyline,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			color: { control: 'color' },
			weight: { control: { type: 'range', min: 1, max: 10, step: 1 } },
			dashArray: { control: 'text' }
		},
		args: { zoom: 12, color: '#e33', weight: 4, dashArray: '' }
	});
</script>

<Story name="Paris Walk">
	{#snippet template(args)}
		<MapCanvas latitude={48.8566} longitude={2.3522} zoom={args.zoom}>
			<Polyline
				latLngs={ROUTE}
				style={{ color: args.color, weight: args.weight, dashArray: args.dashArray || undefined }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Dashed" args={{ dashArray: '10 8' }}>
	{#snippet template(args)}
		<MapCanvas latitude={48.8566} longitude={2.3522} zoom={args.zoom}>
			<Polyline
				latLngs={ROUTE}
				style={{ color: args.color, weight: args.weight, dashArray: args.dashArray || undefined }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

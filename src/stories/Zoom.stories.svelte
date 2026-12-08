<script module>
	import preview from '../../.storybook/preview';
	import { Zoom } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const POSITIONS = ['topleft', 'topright', 'bottomleft', 'bottomright'];

	const { Story } = preview.meta({
		title: 'Zoom',
		component: Zoom,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			position: { control: { type: 'select' }, options: POSITIONS },
			zoomInText: { control: 'text' },
			zoomOutText: { control: 'text' }
		},
		args: { position: 'topleft', zoomInText: '+', zoomOutText: '−' }
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<MapCanvas mapOptions={{ zoomControl: false }}>
			<Zoom
				position={args.position}
				options={{ zoomInText: args.zoomInText, zoomOutText: args.zoomOutText }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Bottom Right" args={{ position: 'bottomright' }}>
	{#snippet template(args)}
		<MapCanvas mapOptions={{ zoomControl: false }}>
			<Zoom
				position={args.position}
				options={{ zoomInText: args.zoomInText, zoomOutText: args.zoomOutText }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

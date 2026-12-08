<script module>
	import preview from '../../.storybook/preview';
	import { Scale } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const POSITIONS = ['topleft', 'topright', 'bottomleft', 'bottomright'];

	const { Story } = preview.meta({
		title: 'Scale',
		component: Scale,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			position: { control: { type: 'select' }, options: POSITIONS },
			imperial: { control: 'boolean' },
			metric: { control: 'boolean' },
			maxWidth: { control: { type: 'range', min: 50, max: 300, step: 10 } }
		},
		args: { position: 'bottomleft', imperial: true, metric: true, maxWidth: 100 }
	});
</script>

<Story name="Metric and Imperial">
	{#snippet template(args)}
		<MapCanvas>
			<Scale
				position={args.position}
				options={{ imperial: args.imperial, metric: args.metric, maxWidth: args.maxWidth }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Metric Only" args={{ imperial: false }}>
	{#snippet template(args)}
		<MapCanvas>
			<Scale
				position={args.position}
				options={{ imperial: args.imperial, metric: args.metric, maxWidth: args.maxWidth }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

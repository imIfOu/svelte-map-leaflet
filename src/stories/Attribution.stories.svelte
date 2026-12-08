<script module>
	import preview from '../../.storybook/preview';
	import { Attribution } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const POSITIONS = ['topleft', 'topright', 'bottomleft', 'bottomright'];

	const { Story } = preview.meta({
		title: 'Attribution',
		component: Attribution,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			position: { control: { type: 'select' }, options: POSITIONS },
			prefix: { control: 'text' }
		},
		args: { position: 'bottomright', prefix: 'Leaflet' }
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<MapCanvas mapOptions={{ attributionControl: false }}>
			<Attribution position={args.position} prefix={args.prefix} />
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Custom Prefix" args={{ prefix: 'svelte-map-leaflet' }}>
	{#snippet template(args)}
		<MapCanvas mapOptions={{ attributionControl: false }}>
			<Attribution position={args.position} prefix={args.prefix} />
		</MapCanvas>
	{/snippet}
</Story>

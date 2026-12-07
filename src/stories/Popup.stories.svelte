<script module>
	import preview from '../../.storybook/preview';
	import { Marker, Popup } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'Popup',
		component: Popup,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			content: { control: 'text' },
			maxWidth: { control: { type: 'range', min: 100, max: 600, step: 10 } }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			content: 'Paris, capitale de la France',
			maxWidth: 300
		}
	});
</script>

<Story name="Bound to a Marker">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<Popup options={{ maxWidth: args.maxWidth }}>{args.content}</Popup>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Standalone on the Map">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Popup latLng={[args.latitude, args.longitude]} options={{ maxWidth: args.maxWidth }}>
				{args.content}
			</Popup>
		</MapCanvas>
	{/snippet}
</Story>

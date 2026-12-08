<script module>
	import preview from '../../.storybook/preview';
	import { Circle } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'Circle',
		component: Circle,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			radius: { control: { type: 'range', min: 10, max: 5000, step: 10 } },
			color: { control: 'color' },
			fillColor: { control: 'color' },
			fillOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			marker: { control: 'boolean' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			radius: 500,
			color: '#3388ff',
			fillColor: '#3388ff',
			fillOpacity: 0.2,
			marker: false
		}
	});
</script>

<Story name="Geographic Circle">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Circle
				latLng={[args.latitude, args.longitude]}
				radius={args.radius}
				style={{ color: args.color, fillColor: args.fillColor, fillOpacity: args.fillOpacity }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Circle Marker (fixed pixel radius)" args={{ marker: true, radius: 20 }}>
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Circle
				latLng={[args.latitude, args.longitude]}
				radius={args.radius}
				marker={args.marker}
				style={{ color: args.color, fillColor: args.fillColor, fillOpacity: args.fillOpacity }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

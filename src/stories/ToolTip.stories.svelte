<script module>
	import preview from '../../.storybook/preview';
	import { Marker, ToolTip } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'ToolTip',
		component: ToolTip,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			content: { control: 'text' },
			direction: {
				control: { type: 'select' },
				options: ['top', 'bottom', 'left', 'right', 'center', 'auto']
			},
			permanent: { control: 'boolean' },
			sticky: { control: 'boolean' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			content: 'Paris',
			direction: 'top',
			permanent: false,
			sticky: false
		}
	});
</script>

<Story name="On Hover">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<ToolTip
					options={{
						direction: args.direction,
						permanent: args.permanent,
						sticky: args.sticky
					}}
				>
					{args.content}
				</ToolTip>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Permanent" args={{ permanent: true }}>
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<ToolTip
					options={{
						direction: args.direction,
						permanent: args.permanent,
						sticky: args.sticky
					}}
				>
					{args.content}
				</ToolTip>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

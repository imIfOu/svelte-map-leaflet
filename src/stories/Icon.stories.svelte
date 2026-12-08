<script module>
	import preview from '../../.storybook/preview';
	import { Marker, Icon } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'Icon',
		component: Icon,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			iconUrl: { control: 'text' },
			iconWidth: { control: { type: 'range', min: 10, max: 100, step: 1 } },
			iconHeight: { control: { type: 'range', min: 10, max: 100, step: 1 } }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			iconUrl:
				'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
			iconWidth: 25,
			iconHeight: 41
		}
	});
</script>

<Story name="Custom Icon">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<Icon
					options={{
						iconUrl: args.iconUrl,
						iconSize: [args.iconWidth, args.iconHeight],
						iconAnchor: [args.iconWidth / 2, args.iconHeight],
						popupAnchor: [1, -args.iconHeight + 7]
					}}
				/>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story
	name="Large Icon"
	args={{
		iconWidth: 50,
		iconHeight: 82,
		iconUrl:
			'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png'
	}}
>
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<Icon
					options={{
						iconUrl: args.iconUrl,
						iconSize: [args.iconWidth, args.iconHeight],
						iconAnchor: [args.iconWidth / 2, args.iconHeight],
						popupAnchor: [1, -args.iconHeight + 7]
					}}
				/>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

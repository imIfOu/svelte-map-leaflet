<script module>
	import preview from '../../.storybook/preview';
	import { Marker, DivIcon } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'DivIcon',
		component: DivIcon,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			html: { control: 'text' },
			className: { control: 'text' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			html: '📍 Paris',
			className: ''
		}
	});
</script>

<Story name="Text Label">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<DivIcon options={{ className: args.className }}>
					<span
						style="background: white; border: 1px solid #333; border-radius: 4px; padding: 2px 6px; font-size: 14px; white-space: nowrap;"
					>
						{args.html}
					</span>
				</DivIcon>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Coloured Badge" args={{ html: '42' }}>
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker latLng={[args.latitude, args.longitude]}>
				<DivIcon options={{ className: args.className }}>
					<span
						style="display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: #d33; color: white; font-weight: bold;"
					>
						{args.html}
					</span>
				</DivIcon>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

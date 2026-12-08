<script module>
	import preview from '../../.storybook/preview';
	import { Marker, Popup, ToolTip } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const { Story } = preview.meta({
		title: 'Marker',
		component: Marker,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			latitude: { control: { type: 'range', min: -60, max: 70, step: 0.0001 } },
			longitude: { control: { type: 'range', min: -180, max: 180, step: 0.0001 } },
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			zIndexOffset: { control: { type: 'range', min: 0, max: 1000, step: 10 } },
			draggable: { control: 'boolean' }
		},
		args: {
			latitude: 48.8566,
			longitude: 2.3522,
			zoom: 12,
			opacity: 1,
			zIndexOffset: 1,
			draggable: false
		}
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker
				latLng={[args.latitude, args.longitude]}
				opacity={args.opacity}
				zIndexOffset={args.zIndexOffset}
				options={{ draggable: args.draggable }}
			/>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="With Popup">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker
				latLng={[args.latitude, args.longitude]}
				opacity={args.opacity}
				zIndexOffset={args.zIndexOffset}
				options={{ draggable: args.draggable }}
			>
				<Popup>Paris, capitale de la France</Popup>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="With ToolTip">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker
				latLng={[args.latitude, args.longitude]}
				opacity={args.opacity}
				zIndexOffset={args.zIndexOffset}
				options={{ draggable: args.draggable }}
			>
				<ToolTip>Survole-moi : Paris</ToolTip>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="With Popup and ToolTip">
	{#snippet template(args)}
		<MapCanvas latitude={args.latitude} longitude={args.longitude} zoom={args.zoom}>
			<Marker
				latLng={[args.latitude, args.longitude]}
				opacity={args.opacity}
				zIndexOffset={args.zIndexOffset}
				options={{ draggable: args.draggable }}
			>
				<Popup>Paris</Popup>
				<ToolTip>Paris</ToolTip>
			</Marker>
		</MapCanvas>
	{/snippet}
</Story>

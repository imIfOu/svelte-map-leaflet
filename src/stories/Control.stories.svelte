<script module>
	import preview from '../../.storybook/preview';
	import { Control } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';

	const POSITIONS = ['topleft', 'topright', 'bottomleft', 'bottomright'];

	const { Story } = preview.meta({
		title: 'Control',
		component: Control,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			position: { control: { type: 'select' }, options: POSITIONS },
			content: { control: 'text' }
		},
		args: { position: 'topright', content: 'Custom control' }
	});
</script>

<Story name="Custom Content">
	{#snippet template(args)}
		<MapCanvas>
			<Control position={args.position}>
				<div
					style="background: white; border: 1px solid #999; border-radius: 4px; padding: 6px 10px; font-size: 14px;"
				>
					{args.content}
				</div>
			</Control>
		</MapCanvas>
	{/snippet}
</Story>

<Story name="Bottom Left" args={{ position: 'bottomleft', content: 'Hello from the corner' }}>
	{#snippet template(args)}
		<MapCanvas>
			<Control position={args.position}>
				<div
					style="background: white; border: 1px solid #999; border-radius: 4px; padding: 6px 10px; font-size: 14px;"
				>
					{args.content}
				</div>
			</Control>
		</MapCanvas>
	{/snippet}
</Story>

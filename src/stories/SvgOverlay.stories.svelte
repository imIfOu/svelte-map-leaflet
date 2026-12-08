<script module>
	import preview from '../../.storybook/preview';
	import { SvgOverlay } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_BOUNDS } from './data.js';

	const { Story } = preview.meta({
		title: 'SvgOverlay',
		component: SvgOverlay,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			fill: { control: 'color' }
		},
		args: { zoom: 12, opacity: 1, fill: '#f5d76e' }
	});
</script>

<Story name="Sun over Paris">
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<SvgOverlay bounds={PARIS_BOUNDS} opacity={args.opacity}>
				<svg width="600" height="400" viewBox="0 0 600 400">
					<circle cx="300" cy="200" r="120" fill={args.fill} stroke="#333" stroke-width="4" />
					<text x="300" y="210" font-size="42" text-anchor="middle" fill="#333">Paris</text>
				</svg>
			</SvgOverlay>
		</MapCanvas>
	{/snippet}
</Story>

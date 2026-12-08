<script module>
	import preview from '../../.storybook/preview';
	import { VideoOverlay } from 'svelte-map-leaflet';
	import MapCanvas from './MapCanvas.svelte';
	import { PARIS_BOUNDS, SAMPLE_VIDEO_URL } from './data.js';

	const { Story } = preview.meta({
		title: 'VideoOverlay',
		component: VideoOverlay,
		tags: ['autodocs'],
		parameters: { layout: 'fullscreen' },
		argTypes: {
			zoom: { control: { type: 'range', min: 1, max: 18, step: 1 } },
			url: { control: 'text' },
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } }
		},
		args: { zoom: 12, url: SAMPLE_VIDEO_URL, opacity: 1 }
	});
</script>

<Story name="Video over Paris">
	{#snippet template(args)}
		<MapCanvas zoom={args.zoom}>
			<VideoOverlay url={args.url} bounds={PARIS_BOUNDS} opacity={args.opacity} />
		</MapCanvas>
	{/snippet}
</Story>

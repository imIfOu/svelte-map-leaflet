<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, bounds = [], zIndex = 1, opacity = 1.0, svgProps = {}, options = {}, children } = $props();

	let leafletSvgOverlay = $state();
	let leafletSvgOverlayContent = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () =>
		L.svgOverlay(leafletSvgOverlayContent, bounds, options)
	);

	onMount(() => {
		leafletSvgOverlay = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletSvgOverlay?.setBounds(bounds);
	});

	$effect(() => {
		leafletSvgOverlay?.setZIndex(zIndex);
	});

	$effect(() => {
		leafletSvgOverlay?.setOpacity(opacity);
	});

	export function getInstance() {
		return leafletSvgOverlay;
	}
</script>

<div style="display: none">
	<svg bind:this={leafletSvgOverlayContent} {...svgProps}>
		{@render children?.()}
	</svg>
</div>

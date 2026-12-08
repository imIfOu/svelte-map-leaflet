<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, url, bounds = [], zIndex = 1, opacity = 1.0, options = {} } = $props();

	let leafletImageOverlay = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.imageOverlay(url, bounds, options));

	onMount(() => {
		leafletImageOverlay = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletImageOverlay?.setUrl(url);
	});

	$effect(() => {
		leafletImageOverlay?.setBounds(bounds);
	});

	$effect(() => {
		leafletImageOverlay?.setZIndex(zIndex);
	});

	$effect(() => {
		leafletImageOverlay?.setOpacity(opacity);
	});

	export function getInstance() {
		return leafletImageOverlay;
	}
</script>

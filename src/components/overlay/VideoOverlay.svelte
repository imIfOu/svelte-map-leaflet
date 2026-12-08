<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, url, bounds = [], zIndex = 1, opacity = 1.0, options = {} } = $props();

	let leafletVideoOverlay = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.videoOverlay(url, bounds, options));

	onMount(() => {
		leafletVideoOverlay = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletVideoOverlay?.setUrl(url);
	});

	$effect(() => {
		leafletVideoOverlay?.setBounds(bounds);
	});

	$effect(() => {
		leafletVideoOverlay?.setZIndex(zIndex);
	});

	$effect(() => {
		leafletVideoOverlay?.setOpacity(opacity);
	});

	export function getInstance() {
		return leafletVideoOverlay;
	}
</script>

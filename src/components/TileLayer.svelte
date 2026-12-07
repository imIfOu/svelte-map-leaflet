<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../lib/layer.js';

	let { name, events = {}, url, opacity = 1, zIndex = 1, wms = false, options = {} } = $props();

	let leafletTileLayer = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () =>
		wms ? L.tileLayer.wms(url, options) : L.tileLayer(url, options)
	);

	onMount(() => {
		leafletTileLayer = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletTileLayer?.setUrl(url);
	});

	$effect(() => {
		leafletTileLayer?.setOpacity(opacity);
	});

	$effect(() => {
		leafletTileLayer?.setZIndex(zIndex);
	});

	export function getInstance() {
		return leafletTileLayer;
	}
</script>

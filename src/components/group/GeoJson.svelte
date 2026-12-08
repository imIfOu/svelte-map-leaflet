<script>
	import L from 'leaflet';
	import { onDestroy, onMount, setContext } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, data = [], zIndex = 1, style = {}, options = {}, children } = $props();

	let leafletGeoJson = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.geoJSON(data, options));
	setContext(L.LayerGroup, () => leafletGeoJson);

	onMount(() => {
		leafletGeoJson = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletGeoJson?.setZIndex(zIndex);
	});

	$effect(() => {
		leafletGeoJson?.setStyle(style);
	});

	// Rebuild the GeoJSON content when `data` changes. The first run is
	// skipped because the data is already part of the layer at creation.
	// NOTE: `data` must be read before the early return, otherwise the
	// effect never subscribes to it and later changes are ignored.
	let dataInitialized = false;
	$effect(() => {
		const currentData = data;
		if (!dataInitialized) {
			dataInitialized = true;
			return;
		}
		if (!leafletGeoJson) return;
		leafletGeoJson.clearLayers();
		leafletGeoJson.addData(currentData);
	});

	export function getInstance() {
		return leafletGeoJson;
	}
</script>

{#if leafletGeoJson}
	{@render children?.()}
{/if}

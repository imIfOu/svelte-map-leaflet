<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, latLngs = [], style = {}, options = {}, children } = $props();

	let leafletPolyline = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.polyline(latLngs, options));

	onMount(() => {
		leafletPolyline = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletPolyline?.setLatLngs(latLngs);
	});

	$effect(() => {
		leafletPolyline?.setStyle(style);
	});

	export function getInstance() {
		return leafletPolyline;
	}
</script>

{#if leafletPolyline}
	{@render children?.()}
{/if}

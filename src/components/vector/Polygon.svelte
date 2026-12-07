<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, latLngs = [], style = {}, options = {}, children } = $props();

	let leafletPolygon = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.polygon(latLngs, options));

	onMount(() => {
		leafletPolygon = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletPolygon?.setLatLngs(latLngs);
	});

	$effect(() => {
		leafletPolygon?.setStyle(style);
	});

	export function getInstance() {
		return leafletPolygon;
	}
</script>

{#if leafletPolygon}
	{@render children?.()}
{/if}

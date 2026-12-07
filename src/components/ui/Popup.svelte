<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { DivOverlay } from '../../lib/layer.js';

	let { name, events = {}, latLng = [0, 0], options = {}, children } = $props();

	let leafletPopup = $state();
	let leafletPopupContent = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new DivOverlay(
		name,
		events,
		() => L.popup(options).setLatLng(latLng),
		(layer, divOverlay) => layer.bindPopup(divOverlay),
		(layer, divOverlay) => layer.unbindPopup(divOverlay)
	);

	onMount(() => {
		leafletPopup = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletPopup?.setLatLng(latLng);
	});

	$effect(() => {
		leafletPopup?.setContent(leafletPopupContent);
	});

	export function getInstance() {
		return leafletPopup;
	}
</script>

<div style="display: none">
	{#if leafletPopup}
		<div bind:this={leafletPopupContent}>
			{@render children?.()}
		</div>
	{/if}
</div>

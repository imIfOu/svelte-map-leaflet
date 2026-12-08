<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { DivOverlay } from '../../lib/layer.js';

	let { name, events = {}, latLng = [0, 0], options = {}, children } = $props();

	let leafletToolTip = $state();
	let leafletToolTipContent = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new DivOverlay(
		name,
		events,
		() => L.tooltip(options).setLatLng(latLng),
		(layer, divOverlay) => layer.bindTooltip(divOverlay),
		(layer, divOverlay) => layer.unbindTooltip(divOverlay)
	);

	onMount(() => {
		leafletToolTip = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletToolTip?.setLatLng(latLng);
	});

	$effect(() => {
		leafletToolTip?.setContent(leafletToolTipContent);
	});

	export function getInstance() {
		return leafletToolTip;
	}
</script>

<div style="display: none">
	{#if leafletToolTip}
		<div bind:this={leafletToolTipContent}>
			{@render children?.()}
		</div>
	{/if}
</div>

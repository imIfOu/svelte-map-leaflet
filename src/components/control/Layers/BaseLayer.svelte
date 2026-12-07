<script>
	import L from 'leaflet';
	import { getContext, setContext } from 'svelte';

	let { children } = $props();

	const getControlLayers = getContext(L.Control.Layers);

	// Leaflet's signature is addBaseLayer(layer, name); the Layer helper
	// calls addLayer(layer, name), so the arguments must stay in that order.
	setContext('BaseLayer', {
		addLayer: (layer, name) => getControlLayers?.()?.addBaseLayer(layer, name),
		removeLayer: (layer) => getControlLayers?.()?.removeLayer(layer)
	});
</script>

{#if getControlLayers?.()}
	{@render children?.()}
{/if}

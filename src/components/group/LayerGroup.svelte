<script>
	import L from 'leaflet';
	import { onDestroy, onMount, setContext } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, zIndex = 1, options = {}, children } = $props();

	let leafletLayerGroup = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.layerGroup([], options));
	setContext(L.LayerGroup, () => leafletLayerGroup);

	onMount(() => {
		leafletLayerGroup = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletLayerGroup?.setZIndex(zIndex);
	});

	export function getInstance() {
		return leafletLayerGroup;
	}
</script>

{#if leafletLayerGroup}
	{@render children?.()}
{/if}

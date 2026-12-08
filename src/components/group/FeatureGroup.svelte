<script>
	import L from 'leaflet';
	import { onDestroy, onMount, setContext } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, zIndex = 1, style = {}, options = {}, children } = $props();

	let leafletFeatureGroup = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.featureGroup([], options));
	setContext(L.LayerGroup, () => leafletFeatureGroup);

	onMount(() => {
		leafletFeatureGroup = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletFeatureGroup?.setZIndex(zIndex);
	});

	$effect(() => {
		leafletFeatureGroup?.setStyle(style);
	});

	export function getInstance() {
		return leafletFeatureGroup;
	}
</script>

{#if leafletFeatureGroup}
	{@render children?.()}
{/if}

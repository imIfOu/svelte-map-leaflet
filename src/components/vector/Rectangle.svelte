<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let { name, events = {}, bounds = [], style = {}, options = {}, children } = $props();

	let leafletRectangle = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.rectangle(bounds, options));

	onMount(() => {
		leafletRectangle = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletRectangle?.setBounds(bounds);
	});

	$effect(() => {
		leafletRectangle?.setStyle(style);
	});

	export function getInstance() {
		return leafletRectangle;
	}
</script>

{#if leafletRectangle}
	{@render children?.()}
{/if}

<script>
	import L from 'leaflet';
	import { onDestroy, onMount, setContext } from 'svelte';
	import { Control } from '../../lib/control.js';

	let { position = 'topright', options = {}, children } = $props();

	let leafletControlLayers = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const control = new Control(() => L.control.layers({}, {}, options));
	setContext(L.Control.Layers, () => leafletControlLayers);

	onMount(() => {
		leafletControlLayers = control.mount();
	});

	onDestroy(() => {
		control.destroy();
	});

	$effect(() => {
		control.setPosition(position);
	});

	export function getInstance() {
		return leafletControlLayers;
	}
</script>

{#if leafletControlLayers}
	{@render children?.()}
{/if}

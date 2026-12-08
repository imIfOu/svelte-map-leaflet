<script>
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../src/lib/layer.js';

	// Directly exercises the Layer helper inside a <Map> (via InMap).
	// `construct` must return a Leaflet layer (the mock, in tests).
	let { name, events = {}, construct } = $props();

	// svelte-ignore state_referenced_locally
	const layer = new Layer(name, events, construct);

	onMount(() => {
		layer.mountLayer();
	});
	onDestroy(() => {
		layer.destroyLayer();
	});

	export function getLayer() {
		return layer;
	}
</script>

<script>
	import L from 'leaflet';
	import { setContext } from 'svelte';
	import { Layer } from '../../src/lib/layer.js';

	// Provides a Map context whose getter returns null, so mountLayer
	// must throw "The map is not initialized yet."
	setContext(L.Map, () => null);

	let { construct } = $props();

	// svelte-ignore state_referenced_locally
	const layer = new Layer('test', {}, construct);

	export function mountLayer() {
		return layer.mountLayer();
	}
</script>

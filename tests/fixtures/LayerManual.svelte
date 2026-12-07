<script>
	import { Layer } from '../../src/lib/layer.js';

	// Like LayerFixture, but without onMount/onDestroy: the test drives
	// mountLayer()/destroyLayer() itself, so a throwing factory surfaces
	// synchronously instead of as an unhandled error from onMount.
	let { name, events = {}, construct } = $props();

	// svelte-ignore state_referenced_locally
	const layer = new Layer(name, events, construct);

	export function mountLayer() {
		return layer.mountLayer();
	}
	export function destroyLayer() {
		return layer.destroyLayer();
	}
	export function getLayer() {
		return layer;
	}
</script>

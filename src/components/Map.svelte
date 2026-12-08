<script>
	import L from 'leaflet';
	import { setContext } from 'svelte';
	import EventManager from '../lib/event.js';

	let { options = {}, events = {}, children } = $props();

	let leafletMap = $state();

	setContext(L.Map, () => leafletMap);

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const eventManager = new EventManager(events);

	function initLeafletMap(node) {
		leafletMap = L.map(node, options ?? {});
		eventManager.subscribe(leafletMap);

		return {
			destroy() {
				eventManager.unsubscribe(leafletMap);
				leafletMap?.remove();
				leafletMap = undefined;
			}
		};
	}

	export function getInstance() {
		return leafletMap;
	}
</script>

<div style="height:100%;width:100%;" use:initLeafletMap>
	{#if leafletMap}
		{@render children?.()}
	{/if}
</div>

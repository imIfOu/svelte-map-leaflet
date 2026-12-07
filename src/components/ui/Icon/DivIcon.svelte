<script>
	import L from 'leaflet';
	import { getContext } from 'svelte';

	let { options = {}, children } = $props();

	let leafletDivIcon = $state();
	let leafletDivIconContent = $state();

	const getMarker = getContext(L.Marker);

	$effect(() => {
		const marker = getMarker?.();
		if (!marker || !leafletDivIconContent) return;
		// Use a local variable: assigning to `leafletDivIcon` and then
		// reading it in the same effect would make the effect subscribe to
		// itself and loop (effect_update_depth_exceeded).
		const divIcon = L.divIcon({ ...options, html: leafletDivIconContent });
		leafletDivIcon = divIcon;
		marker.setIcon(divIcon);
	});

	export function getInstance() {
		return leafletDivIcon;
	}
</script>

<div style="display: none">
	<div bind:this={leafletDivIconContent}>
		{@render children?.()}
	</div>
</div>

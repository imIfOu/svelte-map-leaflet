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
		leafletDivIcon = L.divIcon({ ...options, html: leafletDivIconContent });
		marker.setIcon(leafletDivIcon);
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

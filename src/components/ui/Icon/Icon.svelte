<script>
	import L from 'leaflet';
	import { getContext } from 'svelte';

	let { options = {} } = $props();

	let leafletIcon = $state();

	const getMarker = getContext(L.Marker);

	$effect(() => {
		const marker = getMarker?.();
		if (!marker) return;
		leafletIcon = L.icon(options);
		marker.setIcon(leafletIcon);
	});

	export function getInstance() {
		return leafletIcon;
	}
</script>

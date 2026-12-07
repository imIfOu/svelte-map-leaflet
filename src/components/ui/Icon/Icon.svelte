<script>
	import L from 'leaflet';
	import { getContext } from 'svelte';

	let { options = {} } = $props();

	let leafletIcon = $state();

	const getMarker = getContext(L.Marker);

	$effect(() => {
		const marker = getMarker?.();
		if (!marker) return;
		// Use a local variable: assigning to `leafletIcon` and then reading
		// it in the same effect would make the effect subscribe to itself
		// and loop (effect_update_depth_exceeded).
		const icon = L.icon(options);
		leafletIcon = icon;
		marker.setIcon(icon);
	});

	export function getInstance() {
		return leafletIcon;
	}
</script>

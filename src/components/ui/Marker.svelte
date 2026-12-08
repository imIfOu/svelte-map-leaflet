<script module>
	import L from 'leaflet';

	// Shared default icon (Leaflet 1.9.x images from the CDN).
	const defaultIcon = L.icon({
		iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
		iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
		shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
		iconSize: [25, 41],
		iconAnchor: [12, 41],
		popupAnchor: [1, -34],
		tooltipAnchor: [16, -28],
		shadowSize: [41, 41]
	});
</script>

<script>
	// `L` comes from the module script above.
	import { onDestroy, onMount, setContext } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let {
		name,
		events = {},
		latLng = [0, 0],
		zIndexOffset = 1,
		icon = defaultIcon,
		opacity = 1,
		options = {},
		children
	} = $props();

	let leafletMarker = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () => L.marker(latLng, options));
	setContext(L.Marker, () => leafletMarker);

	onMount(() => {
		leafletMarker = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletMarker?.setLatLng(latLng);
	});

	$effect(() => {
		leafletMarker?.setZIndexOffset(zIndexOffset);
	});

	$effect(() => {
		leafletMarker?.setOpacity(opacity);
	});

	$effect(() => {
		leafletMarker?.setIcon(icon);
	});

	export function getInstance() {
		return leafletMarker;
	}
</script>

{#if leafletMarker}
	{@render children?.()}
{/if}

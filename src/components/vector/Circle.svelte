<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Layer } from '../../lib/layer.js';

	let {
		name,
		events = {},
		latLng = [0, 0],
		radius = 10,
		style = {},
		options = {},
		marker = false,
		children
	} = $props();

	let leafletCircle = $state();

	// `marker` renders a circle marker (fixed pixel radius) instead of a
	// geographic circle. This was inverted in 0.5.0 and is fixed here.
	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const layerComponent = new Layer(name, events, () =>
		marker ? L.circleMarker(latLng, options) : L.circle(latLng, options)
	);

	onMount(() => {
		leafletCircle = layerComponent.mountLayer();
	});

	onDestroy(() => {
		layerComponent.destroyLayer();
	});

	$effect(() => {
		leafletCircle?.setLatLng(latLng);
	});

	$effect(() => {
		leafletCircle?.setRadius(radius);
	});

	$effect(() => {
		leafletCircle?.setStyle(style);
	});

	export function getInstance() {
		return leafletCircle;
	}
</script>

{#if leafletCircle}
	{@render children?.()}
{/if}

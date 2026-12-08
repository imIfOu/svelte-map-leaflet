<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Control } from '../../lib/control.js';

	let { prefix = 'Leaflet', position = 'bottomright', options = {} } = $props();

	let leafletControlAttribution = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const control = new Control(() => L.control.attribution(options));

	onMount(() => {
		leafletControlAttribution = control.mount();
	});

	onDestroy(() => {
		control.destroy();
	});

	$effect(() => {
		leafletControlAttribution?.setPrefix(prefix);
	});

	$effect(() => {
		control.setPosition(position);
	});

	export function getInstance() {
		return leafletControlAttribution;
	}
</script>

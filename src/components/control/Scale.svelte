<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Control } from '../../lib/control.js';

	let { position = 'bottomleft', options = {} } = $props();

	let leafletControlScale = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const control = new Control(() => L.control.scale(options));

	onMount(() => {
		leafletControlScale = control.mount();
	});

	onDestroy(() => {
		control.destroy();
	});

	$effect(() => {
		control.setPosition(position);
	});

	export function getInstance() {
		return leafletControlScale;
	}
</script>

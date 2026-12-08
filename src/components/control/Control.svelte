<script>
	import L from 'leaflet';
	import { onDestroy, onMount } from 'svelte';
	import { Control } from '../../lib/control.js';

	let { position = 'topright', children } = $props();

	let leafletControl = $state();
	let leafletControlContent = $state();

	// svelte-ignore state_referenced_locally -- layers/controls are built once from the initial props; later changes go through Leaflet setters in $effect blocks
	const control = new Control(() => {
		const leafletControlInstance = L.control();
		leafletControlInstance.onAdd = () => leafletControlContent;
		return leafletControlInstance;
	});

	onMount(() => {
		leafletControl = control.mount();
	});

	onDestroy(() => {
		control.destroy();
	});

	$effect(() => {
		control.setPosition(position);
	});

	export function getInstance() {
		return leafletControl;
	}
</script>

<div style="display: none">
	<div bind:this={leafletControlContent}>
		{@render children?.()}
	</div>
</div>

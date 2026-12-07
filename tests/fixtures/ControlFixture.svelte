<script>
	import { onDestroy, onMount } from 'svelte';
	import { Control } from '../../src/lib/control.js';

	let { construct } = $props();

	// svelte-ignore state_referenced_locally
	const control = new Control(construct);

	onMount(() => {
		control.mount();
	});
	onDestroy(() => {
		control.destroy();
	});

	export function getControl() {
		return control;
	}
</script>

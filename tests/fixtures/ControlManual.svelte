<script>
	import { Control } from '../../src/lib/control.js';

	// Like ControlFixture, but without onMount/onDestroy: the test drives
	// mount()/destroy() itself, so a throwing factory surfaces synchronously.
	let { construct } = $props();

	// svelte-ignore state_referenced_locally
	const control = new Control(construct);

	export function mount() {
		return control.mount();
	}
	export function destroy() {
		return control.destroy();
	}
	export function getControl() {
		return control;
	}
</script>

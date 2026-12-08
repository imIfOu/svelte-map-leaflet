<script>
	import Map from '../../src/components/Map.svelte';
	import Control from '../../src/components/control/Control.svelte';

	let { position = 'topright' } = $props();
	let controlInstance = $state();

	export function getControlInstance() {
		return controlInstance;
	}
</script>

<Map>
	<Control {position} bind:this={controlInstance}>
		<span>Control content</span>
	</Control>
</Map>

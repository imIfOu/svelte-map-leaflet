<script>
	import Map from '../../src/components/Map.svelte';
	import Marker from '../../src/components/ui/Marker.svelte';

	// Map > group > Marker. `group` is a component, `groupProps` its props.
	let { group, groupProps = {}, markerProps = {} } = $props();

	let groupInstance = $state();
	let markerInstance = $state();

	export function getGroupInstance() {
		return groupInstance;
	}
	export function getMarkerInstance() {
		return markerInstance;
	}
</script>

<Map>
	{@const G = group}
	<G {...groupProps} bind:this={groupInstance}>
		<Marker {...markerProps} bind:this={markerInstance} />
	</G>
</Map>

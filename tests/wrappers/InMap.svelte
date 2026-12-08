<script>
	import Map from '../../src/components/Map.svelte';

	// Generic test wrapper: renders any component inside a <Map>, so the
	// component under test gets its Leaflet map context.
	let { component, props = {}, mapOptions = {} } = $props();

	// svelte-ignore state_referenced_locally -- childProps is intentionally seeded from the initial props; updates go through updateProps()
	let childProps = $state(props);
	let childInstance = $state();
	let mapInstance = $state();

	export function updateProps(next) {
		childProps = { ...childProps, ...next };
	}

	export function getChildInstance() {
		return childInstance;
	}

	export function getMapInstance() {
		return mapInstance;
	}
</script>

<Map options={mapOptions} bind:this={mapInstance}>
	{@const C = component}
	<C {...childProps} bind:this={childInstance} />
</Map>

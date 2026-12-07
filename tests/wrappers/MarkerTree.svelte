<script>
	import Map from '../../src/components/Map.svelte';
	import Marker from '../../src/components/ui/Marker.svelte';
	import Popup from '../../src/components/ui/Popup.svelte';
	import ToolTip from '../../src/components/ui/ToolTip.svelte';
	import Icon from '../../src/components/ui/Icon/Icon.svelte';
	import DivIcon from '../../src/components/ui/Icon/DivIcon.svelte';

	// Map > Marker > one child, chosen by `child`:
	// 'popup' | 'tooltip' | 'icon' | 'divIcon' | 'none'
	let { child = 'none', markerProps = {}, childProps = {} } = $props();

	let markerInstance = $state();
	let childInstance = $state();

	export function getMarkerInstance() {
		return markerInstance;
	}
	export function getChildInstance() {
		return childInstance;
	}
</script>

<Map>
	<Marker {...markerProps} bind:this={markerInstance}>
		{#if child === 'popup'}
			<Popup {...childProps} bind:this={childInstance}>Popup content</Popup>
		{:else if child === 'tooltip'}
			<ToolTip {...childProps} bind:this={childInstance}>Tooltip content</ToolTip>
		{:else if child === 'icon'}
			<Icon {...childProps} bind:this={childInstance} />
		{:else if child === 'divIcon'}
			<DivIcon {...childProps} bind:this={childInstance}>Div icon</DivIcon>
		{/if}
	</Marker>
</Map>

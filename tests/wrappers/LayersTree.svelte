<script>
	import Map from '../../src/components/Map.svelte';
	import Layers from '../../src/components/control/Layers.svelte';
	import BaseLayer from '../../src/components/control/Layers/BaseLayer.svelte';
	import Overlay from '../../src/components/control/Layers/Overlay.svelte';
	import TileLayer from '../../src/components/TileLayer.svelte';
	import Marker from '../../src/components/ui/Marker.svelte';

	// Map > Layers > (BaseLayer > TileLayer) + (Overlay > Marker)
	let { baseName = 'OSM', overlayName = 'Markers' } = $props();

	const tileUrl = 'https://example.com/{z}/{x}/{y}.png';
</script>

<Map>
	<Layers>
		<BaseLayer>
			<TileLayer name={baseName} url={tileUrl} />
		</BaseLayer>
		<Overlay>
			<Marker name={overlayName} latLng={[1, 2]} />
		</Overlay>
	</Layers>
</Map>

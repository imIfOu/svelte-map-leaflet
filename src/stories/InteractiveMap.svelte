<script>
	import { Map, TileLayer, Marker, Popup } from 'svelte-map-leaflet';
	import { OSM_URL, PARIS } from './data.js';

	let { latitude = PARIS[0], longitude = PARIS[1], zoom = 12 } = $props();

	let mapComponent = $state();
	let clickedMarkers = $state([]);

	function onMapClick(event) {
		clickedMarkers = [...clickedMarkers, event.latlng];
	}

	function recenter() {
		mapComponent?.getInstance()?.setView([latitude, longitude], zoom);
	}

	function clearMarkers() {
		clickedMarkers = [];
	}
</script>

<div style="display: flex; gap: 8px; padding: 8px;">
	<button onclick={recenter}>Recentrer sur Paris</button>
	<button onclick={clearMarkers}>Effacer les marqueurs ({clickedMarkers.length})</button>
	<span style="align-self: center;">Clique sur la carte pour ajouter un marqueur.</span>
</div>

<div style="height: 400px; width: 100%;">
	<Map
		options={{ center: [latitude, longitude], zoom }}
		events={{ click: onMapClick }}
		bind:this={mapComponent}
	>
		<TileLayer url={OSM_URL} />
		{#each clickedMarkers as latLng, i (i)}
			<Marker {latLng}>
				<Popup>Marqueur {i + 1}<br />{latLng.lat.toFixed(4)}, {latLng.lng.toFixed(4)}</Popup>
			</Marker>
		{/each}
	</Map>
</div>

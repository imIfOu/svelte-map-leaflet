<script>
	import 'leaflet/dist/leaflet.css';
	import {
		Map, TileLayer, Marker, Popup, ToolTip, Circle, Polygon,
		Zoom, Scale, Attribution, Layers, BaseLayer, Overlay, LayerGroup
	} from 'svelte-map-leaflet';

	const mapOptions = { center: [48.8566, 2.3522], zoom: 12 };
	const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
	const markerLatLng = [48.8566, 2.3522];

	let mapComponent = $state();

	function recenter() {
		mapComponent?.getInstance()?.setView(markerLatLng, 12);
	}

	function onMapClick(event) {
		console.log('map clicked', event.latlng);
	}
</script>

<button onclick={recenter}>Recenter on Paris</button>

<div class="map">
	<Map options={mapOptions} events={{ click: onMapClick }} bind:this={mapComponent}>
		<TileLayer url={tileUrl} />
		<Marker latLng={markerLatLng}>
			<Popup>Paris</Popup>
			<ToolTip>Paris</ToolTip>
		</Marker>
		<Circle latLng={[48.86, 2.35]} radius={500} />
		<Polygon latLngs={[[48.87, 2.34], [48.87, 2.36], [48.85, 2.36]]} />
		<Zoom />
		<Scale />
		<Attribution />
		<Layers>
			<BaseLayer>
				<TileLayer name="OSM" url={tileUrl} />
			</BaseLayer>
			<Overlay>
				<LayerGroup name="Markers">
					<Marker latLng={[48.85, 2.34]} />
				</LayerGroup>
			</Overlay>
		</Layers>
	</Map>
</div>

<style>
	.map {
		height: 400px;
		width: 600px;
	}
</style>

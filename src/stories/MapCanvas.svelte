<script>
	import { Map, TileLayer } from 'svelte-map-leaflet';
	import { OSM_URL } from './data.js';

	let {
		latitude = 48.8566,
		longitude = 2.3522,
		zoom = 12,
		tileUrl = OSM_URL,
		mapOptions = {},
		height = '400px',
		children
	} = $props();
</script>

<div style="height: {height}; width: 100%;">
	<Map options={{ center: [latitude, longitude], zoom, ...mapOptions }}>
		{#if tileUrl}
			<TileLayer url={tileUrl} />
		{/if}
		{@render children?.()}
	</Map>
</div>

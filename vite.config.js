import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Development demo only: the demo app imports the library source directly
// so changes to src/ are reflected immediately with HMR.
export default defineConfig({
	root: 'demo',
	plugins: [svelte()],
	resolve: {
		alias: {
			'svelte-map-leaflet': fileURLToPath(new URL('./src/index.js', import.meta.url))
		}
	}
});

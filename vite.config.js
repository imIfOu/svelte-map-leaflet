import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Shared Vite config: Storybook (and any Vite consumer) needs the Svelte
// plugin to compile .svelte files. Stories import the library by its
// package name; the alias resolves it to the local source so changes to
// src/ are reflected immediately with HMR.
export default defineConfig({
	plugins: [svelte()],
	resolve: {
		alias: {
			'svelte-map-leaflet': fileURLToPath(new URL('./src/index.js', import.meta.url))
		}
	}
});

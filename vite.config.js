import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Shared Vite config: Storybook (and any Vite consumer) needs the Svelte
// plugin to compile .svelte files. Stories import the library by its
// package name; the alias resolves it to the local source so changes to
// src/ are reflected immediately with HMR.
// With STORYBOOK_USE_PUBLISHED=1, skip the alias so imports resolve to
// the published svelte-map-leaflet from the registry (installed as a
// devDependency) instead of local src/.
export default defineConfig({
	plugins: [svelte()],
	...(process.env.STORYBOOK_USE_PUBLISHED === '1'
		? {}
		: {
				resolve: {
					alias: {
						'svelte-map-leaflet': fileURLToPath(new URL('./src/index.js', import.meta.url))
					}
				}
			})
});

import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Shared Vite config: Storybook (and any Vite consumer) needs the Svelte
// plugin to compile .svelte files. Stories import the library by its
// package name; the alias resolves it to the local source so changes to
// src/ are reflected immediately with HMR. With
// STORYBOOK_USE_PUBLISHED=1, the alias points explicitly at the installed
// published package (node_modules/svelte-map-leaflet/dist/index.js):
// bare-specifier resolution alone fails in CI (Rolldown cannot resolve
// the self-referencing package name), so the alias must be explicit
// in published mode too.
const published = process.env.STORYBOOK_USE_PUBLISHED === '1';
export default defineConfig({
	plugins: [svelte()],
	resolve: {
		alias: {
			'svelte-map-leaflet': fileURLToPath(
				new URL(
					published
						? './node_modules/svelte-map-leaflet/dist/index.js'
						: './src/index.js',
					import.meta.url
				)
			)
		}
	}
});

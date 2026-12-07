import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';

export default defineConfig({
	plugins: [svelte(), svelteTesting()],
	resolve: {
		// Tests never touch the real Leaflet: every `import L from 'leaflet'`
		// resolves to the targeted mock in tests/mocks/leaflet.js.
		alias: {
			leaflet: fileURLToPath(new URL('./tests/mocks/leaflet.js', import.meta.url))
		}
	},
	test: {
		environment: 'jsdom',
		include: ['tests/**/*.test.js'],
		setupFiles: ['./tests/setup.js']
	}
});

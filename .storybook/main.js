import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/svelte-vite/node';

export default defineMain({
	stories: ['../src/stories/**/*.stories.@(js|ts|svelte)', '../src/**/*.mdx'],
	addons: ['@storybook/addon-docs'],
	framework: '@storybook/svelte-vite',
	viteFinal: async (config) => {
		// Stories import the library the way users do, from its package
		// name; resolve it to the local source so HMR works on src/.
		// With STORYBOOK_USE_PUBLISHED=1, skip the alias so imports
		// resolve to the published svelte-map-leaflet from the registry
		// (installed as a devDependency) instead of local src/.
		if (process.env.STORYBOOK_USE_PUBLISHED !== '1') {
			config.resolve = config.resolve ?? {};
			config.resolve.alias = {
				...(config.resolve.alias ?? {}),
				'svelte-map-leaflet': fileURLToPath(new URL('../src/index.js', import.meta.url))
			};
		}
		return config;
	}
});

import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/svelte-vite/node';

export default defineMain({
	stories: ['../src/stories/**/*.stories.@(js|ts|svelte)', '../src/**/*.mdx'],
	addons: ['@storybook/addon-docs'],
	framework: '@storybook/svelte-vite',
	viteFinal: async (config) => {
		// Stories import the library the way users do, from its package
		// name. Always resolve it with an explicit alias: to the local
		// source so HMR works on src/, or, with
		// STORYBOOK_USE_PUBLISHED=1, to the installed published package
		// (node_modules/svelte-map-leaflet/dist/index.js). Bare-specifier
		// resolution alone fails in CI (Rolldown cannot resolve the
		// self-referencing package name), so the alias must be explicit
		// in published mode too.
		const published = process.env.STORYBOOK_USE_PUBLISHED === '1';
		config.resolve = config.resolve ?? {};
		config.resolve.alias = {
			...(config.resolve.alias ?? {}),
			'svelte-map-leaflet': fileURLToPath(
				new URL(
					published
						? '../node_modules/svelte-map-leaflet/dist/index.js'
						: '../src/index.js',
					import.meta.url
				)
			)
		};
		return config;
	}
});

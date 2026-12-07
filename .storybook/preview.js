import 'leaflet/dist/leaflet.css';
import { definePreview } from '@storybook/svelte-vite';
import addonDocs from '@storybook/addon-docs';

export default definePreview({
	addons: [addonDocs()],
	parameters: {
		layout: 'fullscreen',
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		}
	}
});

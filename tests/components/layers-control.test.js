import { describe, expect, it } from 'vitest';
import LayersTree from '../wrappers/LayersTree.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, renderWrapper } from '../helpers.js';

describe('BaseLayer / Overlay inside a Layers control', () => {
	it('registers the tile layer as a base layer with (layer, name) order', async () => {
		const { cleanup } = await renderWrapper(LayersTree, {});
		try {
			const control = lastCreated('controlLayers');
			const tileLayer = lastCreated('tileLayer');
			// Regression (0.5.0): arguments were inverted, addBaseLayer(name, layer).
			expect(control.addBaseLayer).toHaveBeenCalledWith(tileLayer, 'OSM');
			expect(control.addBaseLayer).not.toHaveBeenCalledWith('OSM', tileLayer);
		} finally {
			cleanup();
		}
	});

	it('registers the marker as an overlay with (layer, name) order', async () => {
		const { cleanup } = await renderWrapper(LayersTree, {});
		try {
			const control = lastCreated('controlLayers');
			const marker = lastCreated('marker');
			expect(control.addOverlay).toHaveBeenCalledWith(marker, 'Markers');
			expect(control.addOverlay).not.toHaveBeenCalledWith('Markers', marker);
		} finally {
			cleanup();
		}
	});

	it('does not add base/overlay layers directly to the map', async () => {
		const { cleanup } = await renderWrapper(LayersTree, {});
		try {
			expect(lastCreated('tileLayer').addTo).not.toHaveBeenCalled();
			expect(lastCreated('marker').addTo).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('removes the layers from the control on destroy', async () => {
		const { cleanup } = await renderWrapper(LayersTree, {});
		const control = lastCreated('controlLayers');
		const tileLayer = lastCreated('tileLayer');
		const marker = lastCreated('marker');
		cleanup();
		expect(control.removeLayer).toHaveBeenCalledWith(tileLayer);
		expect(control.removeLayer).toHaveBeenCalledWith(marker);
		// And the layers themselves are not removed from the map directly.
		expect(tileLayer.remove).not.toHaveBeenCalled();
		expect(marker.remove).not.toHaveBeenCalled();
	});

	it('renders children only once the layers control exists', async () => {
		const { cleanup } = await renderWrapper(LayersTree, {});
		try {
			expect(calls.controlLayers).toHaveLength(1);
			expect(calls.tileLayer).toHaveLength(1);
			expect(calls.marker).toHaveLength(1);
		} finally {
			cleanup();
		}
	});
});

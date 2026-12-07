import { describe, expect, it, vi } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import TileLayer from '../../src/components/TileLayer.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap } from '../helpers.js';

const URL = 'https://example.com/{z}/{x}/{y}.png';

describe('TileLayer', () => {
	it('creates a tile layer with the url and options', async () => {
		const { cleanup } = await renderInMap(TileLayer, { url: URL, options: { attribution: 'OSM' } });
		try {
			const layer = lastCreated('tileLayer');
			expect(layer._url).toBe(URL);
			expect(calls.tileLayer[0].args).toEqual([URL, { attribution: 'OSM' }]);
		} finally {
			cleanup();
		}
	});

	it('adds the layer to the map on mount', async () => {
		const { cleanup } = await renderInMap(TileLayer, { url: URL });
		try {
			expect(lastCreated('tileLayer').addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('uses L.tileLayer.wms when wms is true', async () => {
		const { cleanup } = await renderInMap(TileLayer, { url: URL, wms: true });
		try {
			expect(calls.tileLayer).toHaveLength(0);
			expect(calls.tileLayerWms).toHaveLength(1);
			expect(calls.tileLayerWms[0].args[0]).toBe(URL);
		} finally {
			cleanup();
		}
	});

	it('updates the url, opacity and zIndex when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(TileLayer, {
			url: URL,
			opacity: 1,
			zIndex: 1
		});
		try {
			const layer = lastCreated('tileLayer');
			layer.setUrl.mockClear();
			layer.setOpacity.mockClear();
			layer.setZIndex.mockClear();
			await updateProps({ url: 'https://other.example/{z}/{x}/{y}.png', opacity: 0.5, zIndex: 5 });
			expect(layer.setUrl).toHaveBeenCalledWith('https://other.example/{z}/{x}/{y}.png');
			expect(layer.setOpacity).toHaveBeenCalledWith(0.5);
			expect(layer.setZIndex).toHaveBeenCalledWith(5);
		} finally {
			cleanup();
		}
	});

	it('subscribes events and unsubscribes on destroy', async () => {
		const handler = vi.fn();
		const { cleanup } = await renderInMap(TileLayer, { url: URL, events: { load: handler } });
		const layer = lastCreated('tileLayer');
		expect(layer.on).toHaveBeenCalledWith({ load: handler });
		cleanup();
		expect(layer.off).toHaveBeenCalledWith({ load: handler });
		expect(layer.remove).toHaveBeenCalledTimes(1);
	});

	it('exposes the layer through getInstance()', async () => {
		const { cleanup, child } = await renderInMap(TileLayer, { url: URL });
		try {
			expect(child().getInstance()).toMatchObject({ _type: 'tileLayer', _url: URL });
		} finally {
			cleanup();
		}
	});

	it('throws a clear error outside a <Map>', async () => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			expect(() => mount(TileLayer, { target, props: { url: URL } })).toThrow(
				'inside a <Map>'
			);
		} finally {
			target.remove();
		}
	});
});

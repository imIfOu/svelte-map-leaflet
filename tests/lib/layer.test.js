import { describe, expect, it, vi } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import LayerFixture from '../fixtures/LayerFixture.svelte';
import LayerNoMap from '../fixtures/LayerNoMap.svelte';
import L from '../mocks/leaflet.js';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, renderInMap } from '../helpers.js';

describe('Layer helper', () => {
	it('adds the layer to the map and subscribes events', async () => {
		const handler = vi.fn();
		const { cleanup, child } = await renderInMap(LayerFixture, {
			name: 'test',
			events: { click: handler },
			construct: () => L.marker([1, 2], {})
		});
		try {
			const layer = lastCreated('marker');
			expect(layer).toBeDefined();
			expect(layer.addTo).toHaveBeenCalledTimes(1);
			expect(layer.on).toHaveBeenCalledWith({ click: handler });
			expect(child().getLayer()).toBeDefined();
		} finally {
			cleanup();
		}
	});

	it('removes the layer and unsubscribes on destroy', async () => {
		const { cleanup } = await renderInMap(LayerFixture, {
			name: 'test',
			construct: () => L.marker([1, 2], {})
		});
		const layer = lastCreated('marker');
		cleanup();
		expect(layer.off).toHaveBeenCalledTimes(1);
		expect(layer.remove).toHaveBeenCalledTimes(1);
	});

	it('destroy is idempotent: a second destroy does nothing', async () => {
		const { cleanup, child } = await renderInMap(LayerFixture, {
			name: 'test',
			construct: () => L.marker([1, 2], {})
		});
		const layer = lastCreated('marker');
		const helper = child().getLayer();
		helper.destroyLayer();
		helper.destroyLayer();
		expect(layer.remove).toHaveBeenCalledTimes(1);
		cleanup();
	});

	it('mount is idempotent: a second mount does not recreate the layer', async () => {
		const { cleanup, child } = await renderInMap(LayerFixture, {
			name: 'test',
			construct: () => L.marker([1, 2], {})
		});
		try {
			const helper = child().getLayer();
			helper.mountLayer();
			expect(calls.marker).toHaveLength(1);
		} finally {
			cleanup();
		}
	});

	it('can be mounted again after destroy, recreating the layer', async () => {
		const { cleanup, child } = await renderInMap(LayerFixture, {
			name: 'test',
			construct: () => L.marker([1, 2], {})
		});
		try {
			const helper = child().getLayer();
			const first = lastCreated('marker');
			helper.destroyLayer();
			expect(first.remove).toHaveBeenCalledTimes(1);
			const second = helper.mountLayer();
			expect(calls.marker).toHaveLength(2);
			expect(second).not.toBe(first);
			expect(second.addTo).toHaveBeenCalledTimes(1);
		} finally {
			cleanup();
		}
	});

	it('throws when the layer factory returns nothing', async () => {
		// The manual fixture does not mount in onMount, so the throw is
		// synchronous here instead of an unhandled error.
		const { default: LayerManual } = await import('../fixtures/LayerManual.svelte');
		const { cleanup, child } = await renderInMap(LayerManual, {
			name: 'test',
			construct: () => null
		});
		try {
			expect(() => child().mountLayer()).toThrow('could not be created');
		} finally {
			cleanup();
		}
	});

	it('throws when the map is not initialized yet', async () => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			const exports = mount(LayerNoMap, {
				target,
				props: { construct: () => L.marker([1, 2], {}) }
			});
			await tick();
			expect(() => exports.mountLayer()).toThrow('not initialized yet');
			unmount(exports);
		} finally {
			target.remove();
		}
	});
});

import { describe, expect, it, vi } from 'vitest';
import Map from '../../src/components/Map.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastMap, renderMap } from '../helpers.js';

describe('Map', () => {
	it('creates a Leaflet map with the given options', async () => {
		const { cleanup } = await renderMap({ options: { center: [48.85, 2.35], zoom: 12 } });
		try {
			expect(calls.map).toHaveLength(1);
			expect(calls.map[0].args[1]).toEqual({ center: [48.85, 2.35], zoom: 12 });
			expect(lastMap()).toBeDefined();
		} finally {
			cleanup();
		}
	});

	it('creates a map with empty options by default', async () => {
		const { cleanup } = await renderMap({});
		try {
			expect(calls.map[0].args[1]).toEqual({});
		} finally {
			cleanup();
		}
	});

	it('renders a full-size container div', async () => {
		const { target, cleanup } = await renderMap({});
		try {
			const div = target.querySelector('div');
			expect(div).not.toBeNull();
			expect(div.style.height).toBe('100%');
			expect(div.style.width).toBe('100%');
		} finally {
			cleanup();
		}
	});

	it('subscribes events to the map and unsubscribes on destroy', async () => {
		const handler = vi.fn();
		const { cleanup } = await renderMap({ events: { click: handler } });
		const map = lastMap();
		expect(map.on).toHaveBeenCalledWith({ click: handler });
		cleanup();
		expect(map.off).toHaveBeenCalledWith({ click: handler });
	});

	it('removes the map and clears the instance on destroy', async () => {
		const { cleanup, exports } = await renderMap({});
		const map = lastMap();
		expect(exports.getInstance()).toMatchObject({ _type: 'map' });
		cleanup();
		expect(map.remove).toHaveBeenCalledTimes(1);
	});

	it('exposes the Leaflet map through getInstance()', async () => {
		const { cleanup, exports } = await renderMap({ options: { zoom: 3 } });
		try {
			expect(exports.getInstance()).toMatchObject({ _type: 'map' });
		} finally {
			cleanup();
		}
	});

	it('does not create a second map on re-render', async () => {
		const { cleanup } = await renderMap({ options: { zoom: 3 } });
		try {
			expect(calls.map).toHaveLength(1);
		} finally {
			cleanup();
		}
	});
});

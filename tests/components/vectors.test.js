import { describe, expect, it, vi } from 'vitest';
import Circle from '../../src/components/vector/Circle.svelte';
import Polygon from '../../src/components/vector/Polygon.svelte';
import Polyline from '../../src/components/vector/Polyline.svelte';
import Rectangle from '../../src/components/vector/Rectangle.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap } from '../helpers.js';

describe('Circle', () => {
	it('creates a geographic circle by default', async () => {
		const { cleanup } = await renderInMap(Circle, {
			latLng: [1, 2],
			radius: 100,
			options: {}
		});
		try {
			expect(calls.circle).toHaveLength(1);
			expect(calls.circleMarker).toHaveLength(0);
			expect(calls.circle[0].args).toEqual([[1, 2], {}]);
			expect(lastCreated('circle').addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('creates a circleMarker when marker={true} (regression: logic was inverted)', async () => {
		const { cleanup } = await renderInMap(Circle, {
			latLng: [1, 2],
			marker: true,
			options: {}
		});
		try {
			expect(calls.circle).toHaveLength(0);
			expect(calls.circleMarker).toHaveLength(1);
			expect(calls.circleMarker[0].args).toEqual([[1, 2], {}]);
		} finally {
			cleanup();
		}
	});

	it('updates latLng, radius and style when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Circle, {
			latLng: [0, 0],
			radius: 10,
			style: { color: 'red' }
		});
		try {
			const circle = lastCreated('circle');
			for (const m of ['setLatLng', 'setRadius', 'setStyle']) circle[m].mockClear();
			await updateProps({ latLng: [3, 4], radius: 50, style: { color: 'blue' } });
			expect(circle.setLatLng).toHaveBeenCalledWith([3, 4]);
			expect(circle.setRadius).toHaveBeenCalledWith(50);
			expect(circle.setStyle).toHaveBeenCalledWith({ color: 'blue' });
		} finally {
			cleanup();
		}
	});

	it('removes the circle and unsubscribes events on destroy', async () => {
		const handler = vi.fn();
		const { cleanup } = await renderInMap(Circle, {
			latLng: [0, 0],
			events: { click: handler }
		});
		const circle = lastCreated('circle');
		expect(circle.on).toHaveBeenCalledWith({ click: handler });
		cleanup();
		expect(circle.off).toHaveBeenCalledWith({ click: handler });
		expect(circle.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Polygon', () => {
	const latLngs = [
		[0, 0],
		[1, 0],
		[1, 1]
	];

	it('creates a polygon with latLngs and options', async () => {
		const { cleanup } = await renderInMap(Polygon, { latLngs, options: {} });
		try {
			expect(calls.polygon[0].args).toEqual([latLngs, {}]);
			expect(lastCreated('polygon').addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates latLngs and style when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Polygon, {
			latLngs,
			style: { color: 'red' }
		});
		try {
			const polygon = lastCreated('polygon');
			polygon.setLatLngs.mockClear();
			polygon.setStyle.mockClear();
			const next = [
				[2, 2],
				[3, 2],
				[3, 3]
			];
			await updateProps({ latLngs: next, style: { color: 'green' } });
			expect(polygon.setLatLngs).toHaveBeenCalledWith(next);
			expect(polygon.setStyle).toHaveBeenCalledWith({ color: 'green' });
		} finally {
			cleanup();
		}
	});

	it('removes the polygon on destroy', async () => {
		const { cleanup } = await renderInMap(Polygon, { latLngs });
		const polygon = lastCreated('polygon');
		cleanup();
		expect(polygon.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Polyline', () => {
	const latLngs = [
		[0, 0],
		[1, 1]
	];

	it('creates a polyline with latLngs and options', async () => {
		const { cleanup } = await renderInMap(Polyline, { latLngs, options: {} });
		try {
			expect(calls.polyline[0].args).toEqual([latLngs, {}]);
			expect(lastCreated('polyline').addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates latLngs and style when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Polyline, {
			latLngs,
			style: { color: 'red' }
		});
		try {
			const polyline = lastCreated('polyline');
			polyline.setLatLngs.mockClear();
			polyline.setStyle.mockClear();
			await updateProps({ latLngs: [[5, 5], [6, 6]], style: { color: 'black' } });
			expect(polyline.setLatLngs).toHaveBeenCalledWith([
				[5, 5],
				[6, 6]
			]);
			expect(polyline.setStyle).toHaveBeenCalledWith({ color: 'black' });
		} finally {
			cleanup();
		}
	});

	it('removes the polyline on destroy', async () => {
		const { cleanup } = await renderInMap(Polyline, { latLngs });
		const polyline = lastCreated('polyline');
		cleanup();
		expect(polyline.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Rectangle', () => {
	const bounds = [
		[0, 0],
		[10, 10]
	];

	it('creates a rectangle with bounds and options', async () => {
		const { cleanup } = await renderInMap(Rectangle, { bounds, options: {} });
		try {
			expect(calls.rectangle[0].args).toEqual([bounds, {}]);
			expect(lastCreated('rectangle').addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates bounds and style when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Rectangle, {
			bounds,
			style: { color: 'red' }
		});
		try {
			const rectangle = lastCreated('rectangle');
			rectangle.setBounds.mockClear();
			rectangle.setStyle.mockClear();
			await updateProps({
				bounds: [
					[1, 1],
					[5, 5]
				],
				style: { color: 'blue' }
			});
			expect(rectangle.setBounds).toHaveBeenCalledWith([
				[1, 1],
				[5, 5]
			]);
			expect(rectangle.setStyle).toHaveBeenCalledWith({ color: 'blue' });
		} finally {
			cleanup();
		}
	});

	it('removes the rectangle on destroy', async () => {
		const { cleanup } = await renderInMap(Rectangle, { bounds });
		const rectangle = lastCreated('rectangle');
		cleanup();
		expect(rectangle.remove).toHaveBeenCalledTimes(1);
	});
});

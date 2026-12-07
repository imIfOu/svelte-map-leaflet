import { describe, expect, it, vi } from 'vitest';
import ImageOverlay from '../../src/components/overlay/ImageOverlay.svelte';
import SvgOverlay from '../../src/components/overlay/SvgOverlay.svelte';
import VideoOverlay from '../../src/components/overlay/VideoOverlay.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap } from '../helpers.js';

const BOUNDS = [
	[0, 0],
	[10, 10]
];

describe('ImageOverlay', () => {
	it('creates an image overlay with url, bounds and options', async () => {
		const { cleanup } = await renderInMap(ImageOverlay, {
			url: 'https://example.com/img.png',
			bounds: BOUNDS,
			options: { interactive: true }
		});
		try {
			const overlay = lastCreated('imageOverlay');
			expect(calls.imageOverlay[0].args).toEqual([
				'https://example.com/img.png',
				BOUNDS,
				{ interactive: true }
			]);
			expect(overlay.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates url, bounds, zIndex and opacity when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(ImageOverlay, {
			url: 'https://example.com/a.png',
			bounds: BOUNDS,
			zIndex: 1,
			opacity: 1
		});
		try {
			const overlay = lastCreated('imageOverlay');
			for (const m of ['setUrl', 'setBounds', 'setZIndex', 'setOpacity']) overlay[m].mockClear();
			await updateProps({
				url: 'https://example.com/b.png',
				bounds: [
					[1, 1],
					[5, 5]
				],
				zIndex: 3,
				opacity: 0.4
			});
			expect(overlay.setUrl).toHaveBeenCalledWith('https://example.com/b.png');
			expect(overlay.setBounds).toHaveBeenCalledWith([
				[1, 1],
				[5, 5]
			]);
			expect(overlay.setZIndex).toHaveBeenCalledWith(3);
			expect(overlay.setOpacity).toHaveBeenCalledWith(0.4);
		} finally {
			cleanup();
		}
	});

	it('removes the overlay and unsubscribes events on destroy', async () => {
		const handler = vi.fn();
		const { cleanup } = await renderInMap(ImageOverlay, {
			url: 'https://example.com/img.png',
			bounds: BOUNDS,
			events: { click: handler }
		});
		const overlay = lastCreated('imageOverlay');
		expect(overlay.on).toHaveBeenCalledWith({ click: handler });
		cleanup();
		expect(overlay.off).toHaveBeenCalledWith({ click: handler });
		expect(overlay.remove).toHaveBeenCalledTimes(1);
	});
});

describe('SvgOverlay', () => {
	it('creates an svg overlay from the rendered svg element, bounds and options', async () => {
		const { cleanup } = await renderInMap(SvgOverlay, { bounds: BOUNDS, options: {} });
		try {
			const overlay = lastCreated('svgOverlay');
			expect(calls.svgOverlay).toHaveLength(1);
			expect(calls.svgOverlay[0].args[1]).toEqual(BOUNDS);
			// An <svg> element is an SVGElement, not an HTMLElement.
			expect(calls.svgOverlay[0].args[0]).toBeInstanceOf(Element);
			expect(calls.svgOverlay[0].args[0].tagName.toLowerCase()).toBe('svg');
			expect(overlay.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates bounds, zIndex and opacity when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(SvgOverlay, {
			bounds: BOUNDS,
			zIndex: 1,
			opacity: 1
		});
		try {
			const overlay = lastCreated('svgOverlay');
			for (const m of ['setBounds', 'setZIndex', 'setOpacity']) overlay[m].mockClear();
			await updateProps({
				bounds: [
					[2, 2],
					[8, 8]
				],
				zIndex: 2,
				opacity: 0.7
			});
			expect(overlay.setBounds).toHaveBeenCalledWith([
				[2, 2],
				[8, 8]
			]);
			expect(overlay.setZIndex).toHaveBeenCalledWith(2);
			expect(overlay.setOpacity).toHaveBeenCalledWith(0.7);
		} finally {
			cleanup();
		}
	});

	it('removes the overlay on destroy', async () => {
		const { cleanup } = await renderInMap(SvgOverlay, { bounds: BOUNDS });
		const overlay = lastCreated('svgOverlay');
		cleanup();
		expect(overlay.remove).toHaveBeenCalledTimes(1);
	});
});

describe('VideoOverlay', () => {
	it('creates a video overlay with url, bounds and options', async () => {
		const { cleanup } = await renderInMap(VideoOverlay, {
			url: 'https://example.com/video.mp4',
			bounds: BOUNDS,
			options: {}
		});
		try {
			const overlay = lastCreated('videoOverlay');
			expect(calls.videoOverlay[0].args).toEqual(['https://example.com/video.mp4', BOUNDS, {}]);
			expect(overlay.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates url, bounds, zIndex and opacity when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(VideoOverlay, {
			url: 'https://example.com/a.mp4',
			bounds: BOUNDS,
			zIndex: 1,
			opacity: 1
		});
		try {
			const overlay = lastCreated('videoOverlay');
			for (const m of ['setUrl', 'setBounds', 'setZIndex', 'setOpacity']) overlay[m].mockClear();
			await updateProps({
				url: 'https://example.com/b.mp4',
				bounds: [
					[1, 1],
					[9, 9]
				],
				zIndex: 6,
				opacity: 0.2
			});
			expect(overlay.setUrl).toHaveBeenCalledWith('https://example.com/b.mp4');
			expect(overlay.setBounds).toHaveBeenCalledWith([
				[1, 1],
				[9, 9]
			]);
			expect(overlay.setZIndex).toHaveBeenCalledWith(6);
			expect(overlay.setOpacity).toHaveBeenCalledWith(0.2);
		} finally {
			cleanup();
		}
	});

	it('removes the overlay on destroy', async () => {
		const { cleanup } = await renderInMap(VideoOverlay, {
			url: 'https://example.com/video.mp4',
			bounds: BOUNDS
		});
		const overlay = lastCreated('videoOverlay');
		cleanup();
		expect(overlay.remove).toHaveBeenCalledTimes(1);
	});
});

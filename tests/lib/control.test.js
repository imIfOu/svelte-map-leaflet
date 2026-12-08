import { describe, expect, it } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import ControlFixture from '../fixtures/ControlFixture.svelte';
import L from '../mocks/leaflet.js';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, renderInMap } from '../helpers.js';

describe('Control helper', () => {
	it('creates the control and adds it to the map', async () => {
		const { cleanup, child } = await renderInMap(ControlFixture, {
			construct: () => L.control.zoom({ position: 'topleft' })
		});
		try {
			const control = lastCreated('controlZoom');
			expect(control).toBeDefined();
			expect(control.addTo).toHaveBeenCalledTimes(1);
			expect(child().getControl()).toBeDefined();
		} finally {
			cleanup();
		}
	});

	it('removes the control on destroy', async () => {
		const { cleanup } = await renderInMap(ControlFixture, {
			construct: () => L.control.scale({})
		});
		const control = lastCreated('controlScale');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});

	it('destroy is idempotent', async () => {
		const { cleanup, child } = await renderInMap(ControlFixture, {
			construct: () => L.control.scale({})
		});
		const control = lastCreated('controlScale');
		const helper = child().getControl();
		helper.destroy();
		helper.destroy();
		expect(control.remove).toHaveBeenCalledTimes(1);
		cleanup();
	});

	it('mount is idempotent', async () => {
		const { cleanup, child } = await renderInMap(ControlFixture, {
			construct: () => L.control.scale({})
		});
		try {
			const helper = child().getControl();
			helper.mount();
			expect(calls.controlScale).toHaveLength(1);
		} finally {
			cleanup();
		}
	});

	it('setPosition forwards to the control when mounted, and is a no-op before', async () => {
		const { cleanup, child } = await renderInMap(ControlFixture, {
			construct: () => L.control.zoom({})
		});
		try {
			const helper = child().getControl();
			helper.setPosition('bottomright');
			const control = lastCreated('controlZoom');
			expect(control.setPosition).toHaveBeenCalledWith('bottomright');
			helper.destroy();
			// After destroy there is no control to reposition.
			helper.setPosition('topleft');
			expect(control.setPosition).toHaveBeenCalledTimes(1);
		} finally {
			cleanup();
		}
	});

	it('throws when the control factory returns nothing', async () => {
		// The manual fixture does not mount in onMount, so the throw is
		// synchronous here instead of an unhandled error.
		const { default: ControlManual } = await import('../fixtures/ControlManual.svelte');
		const { cleanup, child } = await renderInMap(ControlManual, { construct: () => null });
		try {
			expect(() => child().mount()).toThrow('could not be created');
		} finally {
			cleanup();
		}
	});

	it('throws when used outside a <Map>', async () => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			expect(() =>
				mount(ControlFixture, {
					target,
					props: { construct: () => L.control.scale({}) }
				})
			).toThrow('inside a <Map>');
		} finally {
			target.remove();
		}
	});
});

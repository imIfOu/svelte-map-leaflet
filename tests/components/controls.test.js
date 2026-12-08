import { describe, expect, it, vi } from 'vitest';
import { mount } from 'svelte';
import Attribution from '../../src/components/control/Attribution.svelte';
import Scale from '../../src/components/control/Scale.svelte';
import Zoom from '../../src/components/control/Zoom.svelte';
import Layers from '../../src/components/control/Layers.svelte';
import Control from '../../src/components/control/Control.svelte';
import ControlTree from '../wrappers/ControlTree.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap, renderWrapper } from '../helpers.js';

describe('Zoom', () => {
	it('creates a zoom control with the options and adds it to the map', async () => {
		const { cleanup } = await renderInMap(Zoom, { options: { zoomInText: '+' } });
		try {
			const control = lastCreated('controlZoom');
			expect(calls.controlZoom[0].args).toEqual([{ zoomInText: '+' }]);
			expect(control.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('repositions the control when position changes, default topleft', async () => {
		const { cleanup, updateProps } = await renderInMap(Zoom, {});
		try {
			const control = lastCreated('controlZoom');
			expect(control.setPosition).toHaveBeenCalledWith('topleft');
			control.setPosition.mockClear();
			await updateProps({ position: 'bottomright' });
			expect(control.setPosition).toHaveBeenCalledWith('bottomright');
		} finally {
			cleanup();
		}
	});

	it('removes the control on destroy', async () => {
		const { cleanup } = await renderInMap(Zoom, {});
		const control = lastCreated('controlZoom');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});

	it('exposes the control through getInstance()', async () => {
		const { cleanup, child } = await renderInMap(Zoom, {});
		try {
			expect(child().getInstance()).toMatchObject({ _type: 'controlZoom' });
		} finally {
			cleanup();
		}
	});
});

describe('Scale', () => {
	it('creates a scale control, default position bottomleft', async () => {
		const { cleanup } = await renderInMap(Scale, { options: { imperial: false } });
		try {
			const control = lastCreated('controlScale');
			expect(calls.controlScale[0].args).toEqual([{ imperial: false }]);
			expect(control.addTo).toHaveBeenCalledWith(lastMap());
			expect(control.setPosition).toHaveBeenCalledWith('bottomleft');
		} finally {
			cleanup();
		}
	});

	it('repositions and removes on destroy', async () => {
		const { cleanup, updateProps } = await renderInMap(Scale, {});
		const control = lastCreated('controlScale');
		await updateProps({ position: 'topright' });
		expect(control.setPosition).toHaveBeenCalledWith('topright');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Attribution', () => {
	it('creates an attribution control with the options', async () => {
		const { cleanup } = await renderInMap(Attribution, { options: { prefix: 'Test' } });
		try {
			const control = lastCreated('controlAttribution');
			expect(calls.controlAttribution[0].args).toEqual([{ prefix: 'Test' }]);
			expect(control.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('defaults to position bottomright (regression: was misspelled botttomright)', async () => {
		const { cleanup } = await renderInMap(Attribution, {});
		try {
			expect(lastCreated('controlAttribution').setPosition).toHaveBeenCalledWith('bottomright');
		} finally {
			cleanup();
		}
	});

	it('updates the prefix and the position when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Attribution, { prefix: 'Leaflet' });
		try {
			const control = lastCreated('controlAttribution');
			expect(control.setPrefix).toHaveBeenCalledWith('Leaflet');
			control.setPrefix.mockClear();
			control.setPosition.mockClear();
			await updateProps({ prefix: 'Custom', position: 'topleft' });
			expect(control.setPrefix).toHaveBeenCalledWith('Custom');
			expect(control.setPosition).toHaveBeenCalledWith('topleft');
		} finally {
			cleanup();
		}
	});

	it('removes the control on destroy', async () => {
		const { cleanup } = await renderInMap(Attribution, {});
		const control = lastCreated('controlAttribution');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Layers control', () => {
	it('creates a layers control with empty base/overlay maps and the options', async () => {
		const { cleanup } = await renderInMap(Layers, { options: { collapsed: false } });
		try {
			const control = lastCreated('controlLayers');
			expect(calls.controlLayers[0].args).toEqual([{}, {}, { collapsed: false }]);
			expect(control.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('defaults to position topright and repositions on change', async () => {
		const { cleanup, updateProps } = await renderInMap(Layers, {});
		try {
			const control = lastCreated('controlLayers');
			expect(control.setPosition).toHaveBeenCalledWith('topright');
			await updateProps({ position: 'bottomleft' });
			expect(control.setPosition).toHaveBeenCalledWith('bottomleft');
		} finally {
			cleanup();
		}
	});

	it('removes the control on destroy', async () => {
		const { cleanup } = await renderInMap(Layers, {});
		const control = lastCreated('controlLayers');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});
});

describe('Control (generic)', () => {
	it('creates a control, adds it to the map, and exposes it', async () => {
		const { cleanup, exports } = await renderWrapper(ControlTree, {});
		try {
			const control = lastCreated('control');
			expect(control.addTo).toHaveBeenCalledWith(lastMap());
			expect(exports.getControlInstance().getInstance()).toMatchObject({ _type: 'control' });
		} finally {
			cleanup();
		}
	});

	it('onAdd returns the control content element with the children', async () => {
		const { cleanup, exports } = await renderWrapper(ControlTree, {});
		try {
			const control = exports.getControlInstance().getInstance();
			const content = control.onAdd();
			expect(content).toBeInstanceOf(HTMLElement);
			expect(content.textContent).toContain('Control content');
		} finally {
			cleanup();
		}
	});

	it('repositions when position changes and removes on destroy', async () => {
		const { cleanup, exports } = await renderWrapper(ControlTree, { position: 'topright' });
		const control = lastCreated('control');
		expect(control.setPosition).toHaveBeenCalledWith('topright');
		cleanup();
		expect(control.remove).toHaveBeenCalledTimes(1);
	});

	it('throws a clear error outside a <Map>', async () => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			expect(() => mount(Control, { target, props: {} })).toThrow('inside a <Map>');
		} finally {
			target.remove();
		}
	});
});

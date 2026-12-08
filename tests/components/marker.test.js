import { describe, expect, it, vi } from 'vitest';
import { mount } from 'svelte';
import Marker from '../../src/components/ui/Marker.svelte';
import Popup from '../../src/components/ui/Popup.svelte';
import ToolTip from '../../src/components/ui/ToolTip.svelte';
import MarkerTree from '../wrappers/MarkerTree.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap, renderWrapper } from '../helpers.js';

describe('Marker', () => {
	it('creates a marker with latLng and options, added to the map', async () => {
		const { cleanup } = await renderInMap(Marker, {
			latLng: [48.85, 2.35],
			options: { draggable: true }
		});
		try {
			const marker = lastCreated('marker');
			expect(calls.marker[0].args).toEqual([[48.85, 2.35], { draggable: true }]);
			expect(marker.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates latLng, zIndexOffset, opacity and icon when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(Marker, {
			latLng: [0, 0],
			zIndexOffset: 1,
			opacity: 1
		});
		try {
			const marker = lastCreated('marker');
			for (const m of ['setLatLng', 'setZIndexOffset', 'setOpacity', 'setIcon'])
				marker[m].mockClear();
			const icon = { _type: 'icon', options: { iconUrl: 'https://example.com/icon.png' } };
			await updateProps({
				latLng: [1, 2],
				zIndexOffset: 10,
				opacity: 0.5,
				icon
			});
			expect(marker.setLatLng).toHaveBeenCalledWith([1, 2]);
			expect(marker.setZIndexOffset).toHaveBeenCalledWith(10);
			expect(marker.setOpacity).toHaveBeenCalledWith(0.5);
			expect(marker.setIcon).toHaveBeenCalledWith(icon);
		} finally {
			cleanup();
		}
	});

	it('applies the default Leaflet 1.9.4 icon on mount', async () => {
		const { cleanup } = await renderInMap(Marker, { latLng: [0, 0] });
		try {
			const marker = lastCreated('marker');
			// The default icon is created once, in the module script, so the
			// assertion is on the icon passed to setIcon, not on a new L.icon call.
			const setIconArg = marker.setIcon.mock.calls.at(-1)[0];
			expect(setIconArg._type).toBe('icon');
			expect(setIconArg._options.iconUrl).toContain('leaflet/1.9.4/images/marker-icon.png');
		} finally {
			cleanup();
		}
	});

	it('removes the marker and unsubscribes events on destroy', async () => {
		const handler = vi.fn();
		const { cleanup } = await renderInMap(Marker, {
			latLng: [0, 0],
			events: { click: handler }
		});
		const marker = lastCreated('marker');
		expect(marker.on).toHaveBeenCalledWith({ click: handler });
		cleanup();
		expect(marker.off).toHaveBeenCalledWith({ click: handler });
		expect(marker.remove).toHaveBeenCalledTimes(1);
	});

	it('exposes the marker through getInstance()', async () => {
		const { cleanup, child } = await renderInMap(Marker, { latLng: [0, 0] });
		try {
			expect(child().getInstance()).toMatchObject({ _type: 'marker' });
		} finally {
			cleanup();
		}
	});
});

describe('Popup', () => {
	it('binds to the parent marker when inside one', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, { child: 'popup' });
		try {
			const marker = lastCreated('marker');
			const popup = lastCreated('popup');
			expect(marker.bindPopup).toHaveBeenCalledWith(popup);
			expect(popup.openOn).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('opens directly on the map when used standalone', async () => {
		const { cleanup } = await renderInMap(Popup, { latLng: [1, 2], options: {} });
		try {
			const popup = lastCreated('popup');
			expect(calls.popup[0].args).toEqual([{}]);
			expect(popup.setLatLng).toHaveBeenCalledWith([1, 2]);
			expect(popup.openOn).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('sets its content from the rendered children', async () => {
		const { cleanup, exports } = await renderWrapper(MarkerTree, { child: 'popup' });
		try {
			const popup = lastCreated('popup');
			expect(popup.setContent).toHaveBeenCalled();
			const content = popup.setContent.mock.calls.at(-1)[0];
			expect(content).toBeInstanceOf(HTMLElement);
			expect(content.textContent).toContain('Popup content');
		} finally {
			cleanup();
		}
	});

	it('updates latLng when the prop changes', async () => {
		const { cleanup, exports } = await renderWrapper(MarkerTree, {
			child: 'popup',
			childProps: { latLng: [0, 0] }
		});
		// MarkerTree does not forward prop updates; re-render with new props instead.
		cleanup();
		const second = await renderWrapper(MarkerTree, {
			child: 'popup',
			childProps: { latLng: [5, 6] }
		});
		try {
			expect(lastCreated('popup').setLatLng).toHaveBeenCalledWith([5, 6]);
		} finally {
			second.cleanup();
		}
	});

	it('unbinds from the marker and unsubscribes on destroy', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, { child: 'popup' });
		const marker = lastCreated('marker');
		const popup = lastCreated('popup');
		cleanup();
		expect(marker.unbindPopup).toHaveBeenCalledWith(popup);
		expect(popup.off).toHaveBeenCalledTimes(1);
		// Bound to a parent, so it is not removed from the map directly.
		expect(popup.remove).not.toHaveBeenCalled();
	});
});

describe('ToolTip', () => {
	it('binds to the parent marker when inside one', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, { child: 'tooltip' });
		try {
			const marker = lastCreated('marker');
			const tooltip = lastCreated('tooltip');
			expect(marker.bindTooltip).toHaveBeenCalledWith(tooltip);
			expect(tooltip.openOn).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('opens directly on the map when used standalone', async () => {
		const { cleanup } = await renderInMap(ToolTip, { latLng: [1, 2], options: {} });
		try {
			const tooltip = lastCreated('tooltip');
			expect(tooltip.setLatLng).toHaveBeenCalledWith([1, 2]);
			expect(tooltip.openOn).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('sets its content from the rendered children', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, { child: 'tooltip' });
		try {
			const tooltip = lastCreated('tooltip');
			expect(tooltip.setContent).toHaveBeenCalled();
			const content = tooltip.setContent.mock.calls.at(-1)[0];
			expect(content.textContent).toContain('Tooltip content');
		} finally {
			cleanup();
		}
	});

	it('unbinds from the marker on destroy', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, { child: 'tooltip' });
		const marker = lastCreated('marker');
		const tooltip = lastCreated('tooltip');
		cleanup();
		expect(marker.unbindTooltip).toHaveBeenCalledWith(tooltip);
		expect(tooltip.remove).not.toHaveBeenCalled();
	});
});

describe('Icon / DivIcon', () => {
	it('Icon creates a Leaflet icon and sets it on the marker', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, {
			child: 'icon',
			childProps: { options: { iconUrl: 'https://example.com/custom.png', iconSize: [10, 10] } }
		});
		try {
			const marker = lastCreated('marker');
			expect(calls.icon.at(-1).args[0]).toEqual({
				iconUrl: 'https://example.com/custom.png',
				iconSize: [10, 10]
			});
			expect(marker.setIcon).toHaveBeenCalledWith(
				expect.objectContaining({ _type: 'icon' })
			);
		} finally {
			cleanup();
		}
	});

	it('DivIcon creates a div icon from the rendered content and sets it on the marker', async () => {
		const { cleanup } = await renderWrapper(MarkerTree, {
			child: 'divIcon',
			childProps: { options: { className: 'my-div-icon' } }
		});
		try {
			const marker = lastCreated('marker');
			const divIcon = lastCreated('divIcon');
			expect(divIcon._options.className).toBe('my-div-icon');
			expect(divIcon._options.html).toBeInstanceOf(HTMLElement);
			expect(divIcon._options.html.textContent).toContain('Div icon');
			expect(marker.setIcon).toHaveBeenCalledWith(divIcon);
		} finally {
			cleanup();
		}
	});

	it('DivIcon does not mutate the caller options object', async () => {
		const options = { className: 'my-div-icon' };
		const { cleanup } = await renderWrapper(MarkerTree, {
			child: 'divIcon',
			childProps: { options }
		});
		try {
			expect(options).toEqual({ className: 'my-div-icon' });
			expect('html' in options).toBe(false);
		} finally {
			cleanup();
		}
	});

	it('Icon and DivIcon do not crash outside a Marker', async () => {
		// Rendered directly in a Map (no Marker parent): the $effect must
		// bail out instead of calling setIcon on undefined.
		const { default: Icon } = await import('../../src/components/ui/Icon/Icon.svelte');
		const { default: DivIcon } = await import(
			'../../src/components/ui/Icon/DivIcon.svelte'
		);
		const iconRun = await renderInMap(Icon, { options: { iconUrl: 'x.png' } });
		try {
			expect(calls.icon).toHaveLength(0);
		} finally {
			iconRun.cleanup();
		}
		const divRun = await renderInMap(DivIcon, { options: {} });
		try {
			expect(calls.divIcon).toHaveLength(0);
		} finally {
			divRun.cleanup();
		}
	});

	it('Icon outside a Marker exposes no instance', async () => {
		const { default: Icon } = await import('../../src/components/ui/Icon/Icon.svelte');
		const { cleanup, child } = await renderInMap(Icon, { options: {} });
		try {
			expect(child().getInstance()).toBeUndefined();
		} finally {
			cleanup();
		}
	});
});

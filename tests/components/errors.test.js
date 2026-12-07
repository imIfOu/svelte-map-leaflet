import { describe, expect, it } from 'vitest';
import { mount } from 'svelte';
import TileLayer from '../../src/components/TileLayer.svelte';
import Marker from '../../src/components/ui/Marker.svelte';
import Circle from '../../src/components/vector/Circle.svelte';
import Zoom from '../../src/components/control/Zoom.svelte';
import LayerGroup from '../../src/components/group/LayerGroup.svelte';
import GeoJson from '../../src/components/group/GeoJson.svelte';
import { calls } from '../mocks/leaflet.js';
import { renderInMap } from '../helpers.js';

const OUTSIDE_MAP = 'inside a <Map>';

describe('components used outside a <Map>', () => {
	it.each([
		['TileLayer', TileLayer, { url: 'https://example.com/{z}/{x}/{y}.png' }],
		['Marker', Marker, { latLng: [0, 0] }],
		['Circle', Circle, { latLng: [0, 0] }],
		['LayerGroup', LayerGroup, {}],
		['GeoJson', GeoJson, { data: [] }]
	])('%s throws a clear error', (_name, component, props) => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			expect(() => mount(component, { target, props })).toThrow(OUTSIDE_MAP);
		} finally {
			target.remove();
		}
	});

	it('Zoom (a control) throws a clear error outside a <Map>', () => {
		const target = document.createElement('div');
		document.body.appendChild(target);
		try {
			expect(() => mount(Zoom, { target, props: {} })).toThrow(OUTSIDE_MAP);
		} finally {
			target.remove();
		}
	});
});

describe('destroying a layer that was never added to the map', () => {
	it('unmounting a layer inside a group does not call remove() on it directly', async () => {
		// Covered by the group tests, but asserted here explicitly: a Marker
		// inside a LayerGroup is removed from the group, not from the map.
		const { default: GroupTree } = await import('../wrappers/GroupTree.svelte');
		const { renderWrapper } = await import('../helpers.js');
		const { lastCreated } = await import('../helpers.js');
		const { cleanup } = await renderWrapper(GroupTree, {
			group: LayerGroup,
			groupProps: {},
			markerProps: { latLng: [1, 2] }
		});
		const marker = lastCreated('marker');
		cleanup();
		expect(marker.remove).not.toHaveBeenCalled();
	});

	it('a component with undefined options does not crash', async () => {
		const { cleanup } = await renderInMap(Marker, { latLng: [0, 0], options: undefined });
		try {
			expect(calls.marker).toHaveLength(1);
		} finally {
			cleanup();
		}
	});
});

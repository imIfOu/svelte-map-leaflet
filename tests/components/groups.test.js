import { describe, expect, it, vi } from 'vitest';
import LayerGroup from '../../src/components/group/LayerGroup.svelte';
import FeatureGroup from '../../src/components/group/FeatureGroup.svelte';
import GeoJson from '../../src/components/group/GeoJson.svelte';
import Marker from '../../src/components/ui/Marker.svelte';
import GroupTree from '../wrappers/GroupTree.svelte';
import { calls } from '../mocks/leaflet.js';
import { lastCreated, lastMap, renderInMap, renderWrapper } from '../helpers.js';

describe('LayerGroup', () => {
	it('creates an empty layer group with the options and adds it to the map', async () => {
		const { cleanup } = await renderInMap(LayerGroup, { options: { pane: 'overlayPane' } });
		try {
			const group = lastCreated('layerGroup');
			expect(calls.layerGroup[0].args).toEqual([[], { pane: 'overlayPane' }]);
			expect(group.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates zIndex when the prop changes', async () => {
		const { cleanup, updateProps } = await renderInMap(LayerGroup, { zIndex: 1 });
		try {
			const group = lastCreated('layerGroup');
			group.setZIndex.mockClear();
			await updateProps({ zIndex: 4 });
			expect(group.setZIndex).toHaveBeenCalledWith(4);
		} finally {
			cleanup();
		}
	});

	it('adds child layers to the group instead of the map', async () => {
		const { cleanup } = await renderWrapper(GroupTree, {
			group: LayerGroup,
			groupProps: {},
			markerProps: { latLng: [1, 2] }
		});
		try {
			const group = lastCreated('layerGroup');
			const marker = lastCreated('marker');
			expect(group.addLayer).toHaveBeenCalledWith(marker);
			expect(marker.addTo).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('removes child layers from the group and the group from the map on destroy', async () => {
		const { cleanup } = await renderWrapper(GroupTree, {
			group: LayerGroup,
			groupProps: {},
			markerProps: { latLng: [1, 2] }
		});
		const group = lastCreated('layerGroup');
		const marker = lastCreated('marker');
		cleanup();
		expect(group.removeLayer).toHaveBeenCalledWith(marker);
		expect(group.remove).toHaveBeenCalledTimes(1);
	});

	it('exposes the group through getInstance()', async () => {
		const { cleanup, child } = await renderInMap(LayerGroup, {});
		try {
			expect(child().getInstance()).toMatchObject({ _type: 'layerGroup' });
		} finally {
			cleanup();
		}
	});
});

describe('FeatureGroup', () => {
	it('creates a feature group with the options and adds it to the map', async () => {
		const { cleanup } = await renderInMap(FeatureGroup, { options: {} });
		try {
			const group = lastCreated('featureGroup');
			expect(calls.featureGroup[0].args).toEqual([[], {}]);
			expect(group.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('updates zIndex and style when props change', async () => {
		const { cleanup, updateProps } = await renderInMap(FeatureGroup, {
			zIndex: 1,
			style: { color: 'red' }
		});
		try {
			const group = lastCreated('featureGroup');
			group.setZIndex.mockClear();
			group.setStyle.mockClear();
			await updateProps({ zIndex: 2, style: { color: 'blue' } });
			expect(group.setZIndex).toHaveBeenCalledWith(2);
			expect(group.setStyle).toHaveBeenCalledWith({ color: 'blue' });
		} finally {
			cleanup();
		}
	});

	it('adds child layers to the group instead of the map', async () => {
		const { cleanup } = await renderWrapper(GroupTree, {
			group: FeatureGroup,
			groupProps: {},
			markerProps: { latLng: [3, 4] }
		});
		try {
			expect(lastCreated('featureGroup').addLayer).toHaveBeenCalledWith(lastCreated('marker'));
			expect(lastCreated('marker').addTo).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});
});

describe('GeoJson', () => {
	const data = {
		type: 'FeatureCollection',
		features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [2, 48] } }]
	};
	const otherData = {
		type: 'FeatureCollection',
		features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [3, 49] } }]
	};

	it('creates a GeoJSON layer with the data and options', async () => {
		const { cleanup } = await renderInMap(GeoJson, { data, options: {} });
		try {
			const layer = lastCreated('geoJSON');
			expect(calls.geoJSON[0].args).toEqual([data, {}]);
			expect(layer.addTo).toHaveBeenCalledWith(lastMap());
		} finally {
			cleanup();
		}
	});

	it('rebuilds its content when data changes (regression: data was ignored)', async () => {
		const { cleanup, updateProps } = await renderInMap(GeoJson, { data });
		try {
			const layer = lastCreated('geoJSON');
			layer.clearLayers.mockClear();
			layer.addData.mockClear();
			await updateProps({ data: otherData });
			expect(layer.clearLayers).toHaveBeenCalledTimes(1);
			expect(layer.addData).toHaveBeenCalledWith(otherData);
		} finally {
			cleanup();
		}
	});

	it('does not rebuild on mount (first effect run is skipped)', async () => {
		const { cleanup } = await renderInMap(GeoJson, { data });
		try {
			const layer = lastCreated('geoJSON');
			expect(layer.clearLayers).not.toHaveBeenCalled();
			expect(layer.addData).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	});

	it('updates zIndex and style, and adds children to the group', async () => {
		const { cleanup } = await renderWrapper(GroupTree, {
			group: GeoJson,
			groupProps: { data, zIndex: 1, style: { color: 'red' } },
			markerProps: { latLng: [1, 2] }
		});
		try {
			const layer = lastCreated('geoJSON');
			expect(layer.setZIndex).toHaveBeenCalledWith(1);
			expect(layer.setStyle).toHaveBeenCalledWith({ color: 'red' });
			expect(layer.addLayer).toHaveBeenCalledWith(lastCreated('marker'));
		} finally {
			cleanup();
		}
	});

	it('removes the layer on destroy', async () => {
		const { cleanup } = await renderInMap(GeoJson, { data });
		const layer = lastCreated('geoJSON');
		cleanup();
		expect(layer.remove).toHaveBeenCalledTimes(1);
	});
});

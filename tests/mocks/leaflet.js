/**
 * Targeted Leaflet mock for unit tests.
 *
 * No real map, no DOM panes, no network tiles: every Leaflet factory
 * returns a mock object recording its arguments and the methods called
 * on it. Tests assert that components call the right Leaflet factory
 * with the right arguments, add the layer to the map / group / control,
 * update it through its setters, and clean it up on destroy.
 *
 * This module is only wired in through the Vitest alias for `leaflet`
 * (see vitest.config.js). It is never part of the published package.
 */
import { vi } from 'vitest';

export const created = [];
export const calls = {
	map: [],
	tileLayer: [],
	tileLayerWms: [],
	marker: [],
	circle: [],
	circleMarker: [],
	polygon: [],
	polyline: [],
	rectangle: [],
	layerGroup: [],
	featureGroup: [],
	geoJSON: [],
	imageOverlay: [],
	svgOverlay: [],
	videoOverlay: [],
	popup: [],
	tooltip: [],
	icon: [],
	divIcon: [],
	control: [],
	controlZoom: [],
	controlScale: [],
	controlAttribution: [],
	controlLayers: []
};

export function resetLeafletMock() {
	created.length = 0;
	for (const key of Object.keys(calls)) calls[key].length = 0;
}

function record(type, instance, args) {
	created.push({ type, instance, args });
	calls[type]?.push({ instance, args });
	return instance;
}

function layerMethods(instance) {
	const methods = [
		'on',
		'off',
		'addTo',
		'remove',
		'addLayer',
		'removeLayer',
		'clearLayers',
		'addData',
		'setLatLng',
		'setLatLngs',
		'setBounds',
		'setRadius',
		'setStyle',
		'setOpacity',
		'setZIndex',
		'setZIndexOffset',
		'setUrl',
		'setIcon',
		'setPrefix',
		'setPosition',
		'setContent',
		'bindPopup',
		'unbindPopup',
		'bindTooltip',
		'unbindTooltip',
		'openOn',
		'getLatLng',
		'getBounds'
	];
	for (const name of methods) {
		instance[name] = vi.fn(function (...args) {
			// Real Leaflet setters / chainable methods return the layer.
			// This matters: Popup/ToolTip construct with
			// L.popup(options).setLatLng(latLng), which must return the popup.
			if (name === 'addTo') instance._addedTo = args[0];
			if (name === 'openOn') instance._addedTo = args[0];
			if (name === 'getLatLng') return [0, 0];
			if (name === 'getBounds') return instance._bounds ?? [];
			return instance;
		});
	}
	return instance;
}

function makeLayer(type, args, extra = {}) {
	const instance = { _type: type, _args: args, ...extra };
	layerMethods(instance);
	return record(type, instance, args);
}

function makeMap(node, options) {
	const map = makeLayer('map', [node, options], { _node: node, _options: options });
	map.addControl = vi.fn();
	map.removeControl = vi.fn();
	return map;
}

function makeControl(type, args, extra = {}) {
	const control = { _type: type, _args: args, ...extra };
	control.on = vi.fn();
	control.off = vi.fn();
	control.addTo = vi.fn(function (map) {
		control._addedTo = map;
		return control;
	});
	control.remove = vi.fn();
	control.setPosition = vi.fn(function (position) {
		control._position = position;
	});
	control.setPrefix = vi.fn();
	control.addBaseLayer = vi.fn();
	control.addOverlay = vi.fn();
	control.removeLayer = vi.fn();
	control.onAdd = vi.fn(() => document.createElement('div'));
	return record(type, control, args);
}

// Context keys: distinct identities, used only as Svelte context keys.
class Map {}
class Layer {}
class LayerGroup {}
class Marker {}
class Control {}
Control.Layers = Symbol('control-layers');

function tileLayer(url, options) {
	return makeLayer('tileLayer', [url, options], { _url: url, _options: options });
}
tileLayer.wms = (url, options) =>
	makeLayer('tileLayerWms', [url, options], { _url: url, _options: options });

function controlFactory(options) {
	return makeControl('control', [options], { _options: options });
}
controlFactory.zoom = (options) => makeControl('controlZoom', [options], { _options: options });
controlFactory.scale = (options) => makeControl('controlScale', [options], { _options: options });
controlFactory.attribution = (options) =>
	makeControl('controlAttribution', [options], { _options: options });
controlFactory.layers = (baseLayers, overlays, options) =>
	makeControl('controlLayers', [baseLayers, overlays, options], {
		_baseLayers: baseLayers,
		_overlays: overlays,
		_options: options
	});

const L = {
	map: (node, options) => makeMap(node, options),
	tileLayer,
	marker: (latLng, options) => makeLayer('marker', [latLng, options], { _latLng: latLng }),
	circle: (latLng, options) => makeLayer('circle', [latLng, options], { _latLng: latLng }),
	circleMarker: (latLng, options) =>
		makeLayer('circleMarker', [latLng, options], { _latLng: latLng }),
	polygon: (latLngs, options) => makeLayer('polygon', [latLngs, options], { _latLngs: latLngs }),
	polyline: (latLngs, options) =>
		makeLayer('polyline', [latLngs, options], { _latLngs: latLngs }),
	rectangle: (bounds, options) => makeLayer('rectangle', [bounds, options], { _bounds: bounds }),
	layerGroup: (layers, options) =>
		makeLayer('layerGroup', [layers, options], { _layers: layers }),
	featureGroup: (layers, options) =>
		makeLayer('featureGroup', [layers, options], { _layers: layers }),
	geoJSON: (data, options) => makeLayer('geoJSON', [data, options], { _data: data }),
	imageOverlay: (url, bounds, options) =>
		makeLayer('imageOverlay', [url, bounds, options], { _url: url, _bounds: bounds }),
	svgOverlay: (element, bounds, options) =>
		makeLayer('svgOverlay', [element, bounds, options], { _element: element, _bounds: bounds }),
	videoOverlay: (url, bounds, options) =>
		makeLayer('videoOverlay', [url, bounds, options], { _url: url, _bounds: bounds }),
	popup: (options) => makeLayer('popup', [options], { _options: options }),
	tooltip: (options) => makeLayer('tooltip', [options], { _options: options }),
	icon: (options) => {
		const instance = { _type: 'icon', _options: options, options };
		return record('icon', instance, [options]);
	},
	divIcon: (options) => {
		// DivIcon copies options in the component; keep the object as-is here.
		const instance = { _type: 'divIcon', _options: options, options };
		return record('divIcon', instance, [options]);
	},
	control: controlFactory,
	Map,
	Layer,
	LayerGroup,
	Marker,
	Control
};

export default L;

import L from 'leaflet';
import { getContext, hasContext, setContext } from 'svelte';
import EventManager from './event.js';

function getMapContext() {
	if (!hasContext(L.Map)) {
		throw new Error('[svelte-map-leaflet] This component must be used inside a <Map> component.');
	}
	return getContext(L.Map);
}

/**
 * Shared lifecycle for every component that wraps a Leaflet layer:
 * construction, adding it to the map / a group / a layers control,
 * forwarding Leaflet events, and idempotent, guarded cleanup.
 */
export class Layer {
	constructor(name, events, constructLayer, addIntoContext = true) {
		this.name = name;
		this.constructLayer = constructLayer;
		this._getMap = getMapContext();

		if (hasContext(L.LayerGroup)) {
			this._layerGroup = getContext(L.LayerGroup);
		}

		if (hasContext('BaseLayer')) {
			this._controlLayers = getContext('BaseLayer');
		} else if (hasContext('Overlay')) {
			this._controlLayers = getContext('Overlay');
		}

		if (addIntoContext) {
			setContext(L.Layer, () => this._leafletLayer);
		}

		this._eventManager = new EventManager(events);
		this._leafletLayer = undefined;
		this._mounted = false;
		this._addedToMap = false;
	}

	mountLayer() {
		if (this._mounted) return this._leafletLayer;

		const map = this._getMap();
		if (!map) {
			throw new Error('[svelte-map-leaflet] The map is not initialized yet.');
		}

		this._leafletLayer = this.constructLayer();
		if (!this._leafletLayer) {
			throw new Error('[svelte-map-leaflet] The layer could not be created.');
		}
		this._eventManager.subscribe(this._leafletLayer);

		if (this._layerGroup) {
			this._layerGroup()?.addLayer(this._leafletLayer);
		} else if (this._controlLayers && this.name) {
			this._controlLayers.addLayer(this._leafletLayer, this.name);
		} else {
			this._leafletLayer.addTo(map);
			this._addedToMap = true;
		}

		this._mounted = true;
		return this._leafletLayer;
	}

	destroyLayer() {
		if (!this._mounted || !this._leafletLayer) return;

		const layer = this._leafletLayer;
		this._eventManager.unsubscribe(layer);
		this._layerGroup?.()?.removeLayer(layer);
		this._controlLayers?.removeLayer(layer);
		if (this._addedToMap) {
			layer.remove();
		}

		this._leafletLayer = undefined;
		this._mounted = false;
		this._addedToMap = false;
	}
}

/**
 * Shared lifecycle for Popup and ToolTip: a Leaflet `DivOverlay` that is
 * either bound to a parent layer (e.g. a Marker), registered in a layers
 * control, or opened directly on the map.
 */
export class DivOverlay extends Layer {
	constructor(name, events, constructLayer, bindMethod, unbindMethod) {
		super(name, events, constructLayer, false);
		this._bindMethod = bindMethod;
		this._unbindMethod = unbindMethod;

		if (hasContext(L.Layer)) {
			this._layerParent = getContext(L.Layer);
		}

		this._boundToParent = false;
		this._openedOnMap = false;
	}

	mountLayer() {
		if (this._mounted) return this._leafletLayer;

		const map = this._getMap();
		if (!map) {
			throw new Error('[svelte-map-leaflet] The map is not initialized yet.');
		}

		this._leafletLayer = this.constructLayer();
		if (!this._leafletLayer) {
			throw new Error('[svelte-map-leaflet] The overlay could not be created.');
		}
		this._eventManager.subscribe(this._leafletLayer);

		const parent = this._layerParent?.();
		if (parent) {
			this._bindMethod(parent, this._leafletLayer);
			this._boundToParent = true;
		} else if (this._controlLayers && this.name) {
			this._controlLayers.addLayer(this._leafletLayer, this.name);
		} else {
			this._leafletLayer.openOn(map);
			this._openedOnMap = true;
		}

		this._mounted = true;
		return this._leafletLayer;
	}

	destroyLayer() {
		if (!this._mounted || !this._leafletLayer) return;

		const layer = this._leafletLayer;
		this._eventManager.unsubscribe(layer);

		if (this._boundToParent) {
			const parent = this._layerParent?.();
			if (parent) {
				this._unbindMethod(parent, layer);
			}
			this._boundToParent = false;
		}

		this._controlLayers?.removeLayer(layer);
		if (this._openedOnMap) {
			layer.remove();
			this._openedOnMap = false;
		}

		this._leafletLayer = undefined;
		this._mounted = false;
	}
}

import L from 'leaflet';
import { getContext, hasContext } from 'svelte';

/**
 * Shared lifecycle for Leaflet controls (Zoom, Scale, Attribution, Layers,
 * and the generic Control): creation, adding to the map, repositioning,
 * and idempotent, guarded cleanup.
 */
export class Control {
	constructor(constructControl) {
		this._constructControl = constructControl;

		if (!hasContext(L.Map)) {
			throw new Error('[svelte-map-leaflet] Controls must be used inside a <Map> component.');
		}
		this._getMap = getContext(L.Map);
		this._control = undefined;
		this._mounted = false;
	}

	mount() {
		if (this._mounted) return this._control;

		const map = this._getMap();
		if (!map) {
			throw new Error('[svelte-map-leaflet] The map is not initialized yet.');
		}

		this._control = this._constructControl();
		if (!this._control) {
			throw new Error('[svelte-map-leaflet] The control could not be created.');
		}
		this._control.addTo(map);
		this._mounted = true;
		return this._control;
	}

	destroy() {
		if (!this._mounted || !this._control) return;
		this._control.remove();
		this._control = undefined;
		this._mounted = false;
	}

	setPosition(position) {
		this._control?.setPosition(position);
	}
}

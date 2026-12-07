/**
 * Bridges Leaflet events to plain handler functions.
 *
 * `events` is a record mapping Leaflet event names to handlers, e.g.
 * `{ click: (event) => ..., moveend: (event) => ... }`.
 *
 * The previous array-of-names form relied on Svelte 3's
 * `createEventDispatcher` (removed in Svelte 5). Passing an array now
 * logs a warning and is ignored.
 */
export default class EventManager {
	constructor(events = {}) {
		if (Array.isArray(events)) {
			console.warn(
				'[svelte-map-leaflet] The `events` prop no longer accepts an array of event names. ' +
					'Pass an object mapping event names to handlers instead, e.g. events={{ click: (event) => ... }}.'
			);
			events = {};
		}
		this._events = events ?? {};
	}

	subscribe(target) {
		if (!target || typeof target.on !== 'function') return;
		target.on(this._events);
	}

	unsubscribe(target) {
		if (!target || typeof target.off !== 'function') return;
		target.off(this._events);
	}
}

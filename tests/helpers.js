import { mount, unmount, tick } from 'svelte';
import InMap from './wrappers/InMap.svelte';
import Map from '../src/components/Map.svelte';
import { calls } from './mocks/leaflet.js';

/**
 * Mount `component` inside a <Map> and wait for onMount / $effect to run.
 * Returns the mounted wrapper exports plus a cleanup function.
 *
 * The wrapper exposes:
 * - getChildInstance() — the component's bind:this (so getInstance() works)
 * - getMapInstance() — the Map component
 * - updateProps(next) — merge new props into the child and flush effects
 */
export async function renderInMap(component, props = {}, mapOptions = {}) {
	const target = document.createElement('div');
	document.body.appendChild(target);
	const exports = mount(InMap, {
		target,
		props: { component, props, mapOptions }
	});
	// Map's action + children's onMount + $effect blocks run across ticks.
	await tick();
	await tick();
	await tick();
	return {
		target,
		exports,
		child: () => exports.getChildInstance(),
		map: () => exports.getMapInstance(),
		updateProps: async (next) => {
			exports.updateProps(next);
			await tick();
			await tick();
		},
		cleanup: () => {
			unmount(exports);
			target.remove();
		}
	};
}

/** Mount any wrapper component (e.g. MarkerTree, LayersTree) directly. */
export async function renderWrapper(component, props = {}) {
	const target = document.createElement('div');
	document.body.appendChild(target);
	const exports = mount(component, { target, props });
	await tick();
	await tick();
	await tick();
	return {
		target,
		exports,
		cleanup: () => {
			unmount(exports);
			target.remove();
		}
	};
}

/** Mount <Map> on its own (no children). */
export async function renderMap(props = {}) {
	const target = document.createElement('div');
	document.body.appendChild(target);
	const exports = mount(Map, { target, props });
	await tick();
	await tick();
	return {
		target,
		exports,
		cleanup: () => {
			unmount(exports);
			target.remove();
		}
	};
}

/** The mock Leaflet map created by the most recent <Map> mount. */
export function lastMap() {
	return calls.map.at(-1)?.instance;
}

/** The most recent mock instance created by a given factory, e.g. 'tileLayer'. */
export function lastCreated(type) {
	return calls[type]?.at(-1)?.instance;
}

export async function flush() {
	await tick();
	await tick();
}

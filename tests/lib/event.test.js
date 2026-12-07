import { describe, expect, it, vi } from 'vitest';
import EventManager from '../../src/lib/event.js';

function fakeTarget() {
	return { on: vi.fn(), off: vi.fn() };
}

describe('EventManager', () => {
	it('subscribes the events object to a target via on()', () => {
		const handler = vi.fn();
		const manager = new EventManager({ click: handler });
		const target = fakeTarget();
		manager.subscribe(target);
		expect(target.on).toHaveBeenCalledTimes(1);
		expect(target.on).toHaveBeenCalledWith({ click: handler });
	});

	it('unsubscribes via off() with the same events object', () => {
		const events = { click: vi.fn(), moveend: vi.fn() };
		const manager = new EventManager(events);
		const target = fakeTarget();
		manager.unsubscribe(target);
		expect(target.off).toHaveBeenCalledTimes(1);
		expect(target.off).toHaveBeenCalledWith(events);
	});

	it('does nothing when the target has no on/off methods', () => {
		const manager = new EventManager({ click: vi.fn() });
		expect(() => manager.subscribe(null)).not.toThrow();
		expect(() => manager.subscribe({})).not.toThrow();
		expect(() => manager.unsubscribe(undefined)).not.toThrow();
		expect(() => manager.unsubscribe({})).not.toThrow();
	});

	it('defaults to no events when constructed without arguments', () => {
		const manager = new EventManager();
		const target = fakeTarget();
		manager.subscribe(target);
		expect(target.on).toHaveBeenCalledWith({});
	});

	it('warns and ignores the legacy array form of events', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		try {
			const manager = new EventManager(['click']);
			const target = fakeTarget();
			manager.subscribe(target);
			expect(warn).toHaveBeenCalledWith(expect.stringContaining('no longer accepts an array'));
			expect(target.on).toHaveBeenCalledWith({});
		} finally {
			warn.mockRestore();
		}
	});

	it('treats null events as no events', () => {
		const manager = new EventManager(null);
		const target = fakeTarget();
		manager.subscribe(target);
		expect(target.on).toHaveBeenCalledWith({});
	});
});

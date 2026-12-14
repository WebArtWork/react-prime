import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// React reports invalid props, missing keys, hook misuse and other bugs through console.error. A test that
// logs one fails, so React 19 warnings cannot slip through.
let errors = [];

beforeEach(() => {
    errors = [];
    vi.spyOn(console, 'error').mockImplementation((...args) => {
        errors.push(args.map(String).join(' '));
    });
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();

    if (errors.length) {
        throw new Error(`console.error was called:\n${errors.join('\n')}`);
    }
});

// jsdom has no layout APIs; the components only need them to exist.
if (!window.matchMedia) {
    window.matchMedia = (query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false
    });
}

class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
        return [];
    }
}

window.ResizeObserver ??= NoopObserver;
window.IntersectionObserver ??= NoopObserver;
window.scrollTo = () => {};
Element.prototype.scrollIntoView ??= function () {};

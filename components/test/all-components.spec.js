import { render } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import * as library from '../lib/primereact.all';

// Components that need a parent, a browser feature jsdom lacks, or required props to render at all. Each one is
// covered by a focused spec instead.
const skipped = new Set([
    // Rendered only inside DataTable, ColumnGroup or Row.
    'Column',
    'ColumnGroup',
    'Row',
    // Needs canvas (chart.js).
    'Chart',
    // Needs a ref to a target element or a Stepper parent.
    'Tooltip',
    'StepperPanel',
    // Need children or a template from their parent.
    'CSSTransition',
    'DataViewItem',
    // Not components: an event bus object and React context.
    'EventBus',
    'PrimeReactContext'
]);

const isComponent = (name, value) => /^[A-Z]/.test(name) && (typeof value === 'function' || (typeof value === 'object' && value !== null && '$$typeof' in value)) && !/(Base|Service|Utils|Handler|Context|Provider)$/.test(name);

const components = Object.entries(library).filter(([name, value]) => isComponent(name, value) && !skipped.has(name));

describe('every component renders on React 19', () => {
    it('finds the components', () => {
        expect(components.length).toBeGreaterThan(80);
    });

    it.each(components)('%s', (name, Component) => {
        expect(() =>
            render(
                <React.StrictMode>
                    <Component />
                </React.StrictMode>
            )
        ).not.toThrow();
    });
});

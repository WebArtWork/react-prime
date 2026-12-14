import { act, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { AutoComplete } from '../lib/autocomplete/AutoComplete';
import { Calendar } from '../lib/calendar/Calendar';
import { Column } from '../lib/column/Column';
import { ColorPicker } from '../lib/colorpicker/ColorPicker';
import { ContextMenu } from '../lib/contextmenu/ContextMenu';
import { DataTable } from '../lib/datatable/DataTable';
import { Dropdown } from '../lib/dropdown/Dropdown';
import { Galleria } from '../lib/galleria/Galleria';
import { Menubar } from '../lib/menubar/Menubar';
import { Messages } from '../lib/messages/Messages';
import { MultiSelect } from '../lib/multiselect/MultiSelect';
import { OrderList } from '../lib/orderlist/OrderList';
import { PanelMenu } from '../lib/panelmenu/PanelMenu';
import { PickList } from '../lib/picklist/PickList';
import { Stepper } from '../lib/stepper/Stepper';
import { StepperPanel } from '../lib/stepperpanel/StepperPanel';
import { TieredMenu } from '../lib/tieredmenu/TieredMenu';
import { Toast } from '../lib/toast/Toast';
import { TreeSelect } from '../lib/treeselect/TreeSelect';

// These components render internal parts (panels, sub menus, list bodies, messages) that took `ref` through
// React.forwardRef before 19.0.0 and take it as a prop now. Each test renders the part and checks that the parent
// still reaches its element through the ref.

const cities = [
    { name: 'Kyiv', code: 'KY' },
    { name: 'Lviv', code: 'LV' }
];

const menu = [
    { label: 'File', items: [{ label: 'New' }, { label: 'Open' }] },
    { label: 'Edit', items: [{ label: 'Undo' }] }
];

describe('internal parts take ref as a prop', () => {
    it('AutoComplete opens its panel', async () => {
        const Test = () => {
            const [value, setValue] = React.useState('');
            const [suggestions, setSuggestions] = React.useState([]);

            return <AutoComplete value={value} suggestions={suggestions} completeMethod={() => setSuggestions(['Kyiv', 'Lviv'])} onChange={(e) => setValue(e.value)} dropdown />;
        };

        render(<Test />);
        await act(async () => {
            fireEvent.click(document.querySelector('.p-autocomplete-dropdown'));
        });

        expect(await screen.findByText('Lviv')).toBeTruthy();
        expect(document.querySelector('.p-autocomplete-panel')).toBeTruthy();
    });

    it('Calendar renders its inline panel', () => {
        const { container } = render(<Calendar inline value={new Date(2026, 11, 15)} />);

        expect(container.querySelector('.p-datepicker-inline')).toBeTruthy();
        expect(screen.getByText('2026')).toBeTruthy();
    });

    it('ColorPicker renders its inline panel', () => {
        const { container } = render(<ColorPicker inline value="1976D2" />);

        expect(container.querySelector('.p-colorpicker-panel')).toBeTruthy();
    });

    it('Dropdown opens its panel', async () => {
        const { container } = render(<Dropdown options={cities} optionLabel="name" placeholder="City" />);

        await act(async () => {
            fireEvent.click(container.querySelector('.p-dropdown'));
        });

        expect(document.querySelector('.p-dropdown-panel')).toBeTruthy();
        expect(screen.getByText('Lviv')).toBeTruthy();
    });

    it('MultiSelect opens its panel', async () => {
        const { container } = render(<MultiSelect options={cities} optionLabel="name" placeholder="Cities" />);

        await act(async () => {
            fireEvent.click(container.querySelector('.p-multiselect'));
        });

        expect(document.querySelector('.p-multiselect-panel')).toBeTruthy();
        expect(screen.getByText('Kyiv')).toBeTruthy();
    });

    it('TreeSelect opens its panel', async () => {
        const nodes = [{ key: '0', label: 'Documents', children: [{ key: '0-0', label: 'Work' }] }];
        const { container } = render(<TreeSelect options={nodes} placeholder="Folder" />);

        await act(async () => {
            fireEvent.click(container.querySelector('.p-treeselect'));
        });

        expect(document.querySelector('.p-treeselect-panel')).toBeTruthy();
        expect(screen.getByText('Documents')).toBeTruthy();
    });

    it('DataTable renders its body rows', () => {
        render(
            <DataTable value={cities}>
                <Column field="name" header="Name" />
                <Column field="code" header="Code" />
            </DataTable>
        );

        expect(screen.getByText('Kyiv')).toBeTruthy();
        expect(screen.getByText('LV')).toBeTruthy();
    });

    it('Toast shows a message', async () => {
        const toast = React.createRef();

        render(<Toast ref={toast} />);
        await act(async () => {
            toast.current.show({ severity: 'success', summary: 'Saved', detail: 'The city was saved' });
        });

        expect(screen.getByText('Saved')).toBeTruthy();
        expect(screen.getByText('The city was saved')).toBeTruthy();
    });

    it('Messages shows a message', async () => {
        const messages = React.createRef();

        render(<Messages ref={messages} />);
        await act(async () => {
            messages.current.show({ severity: 'info', summary: 'Note', detail: 'Two cities', sticky: true });
        });

        expect(screen.getByText('Two cities')).toBeTruthy();
    });

    it('Stepper renders headers, separators and content', () => {
        const { container } = render(
            <Stepper>
                <StepperPanel header="Address">Street</StepperPanel>
                <StepperPanel header="Payment">Card</StepperPanel>
            </Stepper>
        );

        expect(screen.getByText('Address')).toBeTruthy();
        expect(screen.getByText('Street')).toBeTruthy();
        expect(container.querySelector('.p-stepper-separator')).toBeTruthy();
    });

    it('TieredMenu, Menubar and PanelMenu render their sub menus', () => {
        render(<TieredMenu model={menu} />);
        render(<Menubar model={menu} />);
        render(<PanelMenu model={menu} />);

        expect(screen.getAllByText('File').length).toBe(3);
    });

    it('ContextMenu opens with its sub menu', async () => {
        const contextMenu = React.createRef();

        render(<ContextMenu ref={contextMenu} model={menu} />);
        await act(async () => {
            contextMenu.current.show(new MouseEvent('contextmenu', { clientX: 10, clientY: 10 }));
        });

        expect(screen.getByText('File')).toBeTruthy();
    });

    it('OrderList and PickList render their lists', () => {
        const template = (item) => item.name;

        render(<OrderList value={cities} itemTemplate={template} header="Cities" />);
        render(<PickList source={cities} target={[]} itemTemplate={template} />);

        expect(screen.getAllByText('Kyiv').length).toBe(2);
    });

    it('Galleria renders its item and thumbnails', () => {
        const images = [
            { src: 'one.webp', alt: 'One' },
            { src: 'two.webp', alt: 'Two' }
        ];
        const { container } = render(<Galleria value={images} item={(image) => <img src={image.src} alt={image.alt} />} thumbnail={(image) => <img src={image.src} alt="" />} />);

        expect(container.querySelector('.p-galleria-item')).toBeTruthy();
        expect(container.querySelector('.p-galleria-thumbnail-container')).toBeTruthy();
    });
});

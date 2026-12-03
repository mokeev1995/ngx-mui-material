import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiDataGrid } from './data-grid';

const rows = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  name: `Row ${index + 1}`,
}));

@Component({
  imports: [MuiDataGrid],
  template: `
    <div style="height: 300px; width: 400px">
      <mui-data-grid
        [rows]="rows"
        [columns]="columns"
        [pageSizeOptions]="[100]"
        [initialState]="{ pagination: { paginationModel: { pageSize: 100 } } }"
      />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Tall {
  readonly rows = rows;
  readonly columns = [
    { field: 'id', width: 80 },
    { field: 'name', width: 160 },
  ];
}

// Virtualization, resizing and keyboard navigation depend on layout: jsdom has none (ADR 0010).
describe('MuiDataGrid (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('renders only the visible rows of a tall grid', async () => {
    const { el } = await renderHost(Tall);
    const rendered = el.querySelectorAll('[role="row"][data-id]').length;
    expect(rendered).toBeGreaterThan(0);
    expect(rendered).toBeLessThan(40);
  });

  it('resizes a column when its separator is dragged', async () => {
    const { el } = await renderHost(Tall);
    const header = el.querySelector<HTMLElement>('[role="columnheader"][data-field="name"]');
    const separator = header?.querySelector<HTMLElement>('.MuiDataGrid-columnSeparator--resizable');
    if (!header || !separator) throw new Error('The column is not resizable.');
    const before = header.getBoundingClientRect().width;
    const box = separator.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const fire = (type: string, clientX: number, target: EventTarget) =>
      target.dispatchEvent(
        new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY: y, buttons: 1 }),
      );
    fire('mousedown', x, separator);
    fire('mousemove', x + 60, document);
    fire('mouseup', x + 60, document);
    await settle();
    expect(header.getBoundingClientRect().width).toBeGreaterThan(before + 30);
  });

  it('moves the focused cell with the arrow keys', async () => {
    const { el } = await renderHost(Tall);
    const press = async (key: string) => {
      const target = document.activeElement ?? document.body;
      target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      await settle();
    };
    const first = el.querySelector<HTMLElement>('[role="gridcell"][data-field="id"]');
    first?.focus();
    await vi.waitFor(() => expect(document.activeElement).toBe(first));
    await press('ArrowRight');
    await vi.waitFor(() => expect(document.activeElement?.getAttribute('data-field')).toBe('name'));
    await press('ArrowDown');
    await vi.waitFor(() =>
      expect(document.activeElement?.closest('[role="row"]')?.getAttribute('data-id')).toBe('2'),
    );
  });
});

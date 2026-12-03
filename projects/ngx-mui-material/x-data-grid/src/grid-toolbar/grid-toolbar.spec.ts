import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { GridFilterModel } from '@mui/x-data-grid';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiDataGrid } from '../data-grid/data-grid';
import { MuiGridColumnsPanelTrigger } from '../grid-columns-panel-trigger/grid-columns-panel-trigger';
import { MuiGridExportCsv } from '../grid-export-csv/grid-export-csv';
import { MuiGridExportPrint } from '../grid-export-print/grid-export-print';
import { MuiGridFilterPanelTrigger } from '../grid-filter-panel-trigger/grid-filter-panel-trigger';
import { MuiGridQuickFilter } from '../grid-quick-filter/grid-quick-filter';
import { MuiGridQuickFilterClear } from '../grid-quick-filter-clear/grid-quick-filter-clear';
import { MuiGridQuickFilterControl } from '../grid-quick-filter-control/grid-quick-filter-control';
import { MuiGridQuickFilterTrigger } from '../grid-quick-filter-trigger/grid-quick-filter-trigger';
import { MuiGridSlot } from '../grid-slot/grid-slot';
import { MuiGridToolbarButton } from '../grid-toolbar-button/grid-toolbar-button';
import { MuiGridToolbar } from './grid-toolbar';

// The toolbar components read the grid's React context, so they are tested inside a grid.
@Component({
  imports: [
    MuiDataGrid,
    MuiGridSlot,
    MuiGridToolbar,
    MuiGridToolbarButton,
    MuiGridColumnsPanelTrigger,
    MuiGridFilterPanelTrigger,
    MuiGridExportCsv,
    MuiGridExportPrint,
    MuiGridQuickFilter,
    MuiGridQuickFilterTrigger,
    MuiGridQuickFilterControl,
    MuiGridQuickFilterClear,
  ],
  template: `
    <mui-data-grid [rows]="rows" [columns]="columns" [(filterModel)]="filter">
      <ng-template muiGridSlot="toolbar">
        <mui-grid-toolbar>
          <mui-grid-columns-panel-trigger id="columns">Columns</mui-grid-columns-panel-trigger>
          <mui-grid-filter-panel-trigger id="filters">Filters</mui-grid-filter-panel-trigger>
          <mui-grid-export-csv id="csv">CSV</mui-grid-export-csv>
          <mui-grid-export-print id="print">Print</mui-grid-export-print>
          <mui-grid-toolbar-button id="own" (click)="clicks.push('own')"
            >Own</mui-grid-toolbar-button
          >
          <mui-grid-quick-filter>
            <mui-grid-quick-filter-trigger id="search">Search</mui-grid-quick-filter-trigger>
            <mui-grid-quick-filter-control placeholder="Find" />
            <mui-grid-quick-filter-clear id="clear">Clear</mui-grid-quick-filter-clear>
          </mui-grid-quick-filter>
        </mui-grid-toolbar>
      </ng-template>
    </mui-data-grid>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Bar {
  readonly rows = [
    { id: 1, name: 'Ada' },
    { id: 2, name: 'Grace' },
  ];
  readonly columns = [{ field: 'name' }];
  readonly filter = signal<GridFilterModel>({ items: [] });
  readonly clicks: string[] = [];
}

describe('Data Grid toolbar components', () => {
  it('render inside the toolbar template of a grid', async () => {
    const { el } = await renderHost(Bar);
    expect(el.querySelector('[role="toolbar"]')).not.toBeNull();
    const found = ['columns', 'filters', 'csv', 'print', 'own', 'search'].filter((id) =>
      el.querySelector(`button#${id}`),
    );
    expect(found).toEqual(['columns', 'filters', 'csv', 'print', 'own', 'search']);
  });

  it('keep native (click) on a toolbar button', async () => {
    const { el, host } = await renderHost(Bar);
    el.querySelector<HTMLElement>('button#own')?.click();
    expect(host.clicks).toEqual(['own']);
  });

  it('open the columns panel', async () => {
    const { el } = await renderHost(Bar);
    el.querySelector<HTMLElement>('button#columns')?.click();
    await settle();
    expect(document.querySelector('.MuiDataGrid-columnsManagement')).not.toBeNull();
  });

  it('filter the rows with the quick filter and follow [(filterModel)]', async () => {
    const { el, host } = await renderHost(Bar);
    el.querySelector<HTMLElement>('button#search')?.click();
    await settle();
    const input = el.querySelector<HTMLInputElement>('input[placeholder="Find"]');
    if (!input) throw new Error('The quick filter input is not rendered.');
    // React tracks the value of a controlled input: set it through the native setter.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'Ada');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 300));
    await settle();
    expect(host.filter().quickFilterValues).toEqual(['Ada']);
    expect(el.querySelectorAll('[role="row"][data-id]')).toHaveLength(1);
  });
});

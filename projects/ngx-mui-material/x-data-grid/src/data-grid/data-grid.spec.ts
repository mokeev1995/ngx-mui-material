import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { GridSortModel } from '@mui/x-data-grid';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiGridCell } from '../grid-cell/grid-cell';
import { MuiGridEditCell } from '../grid-edit-cell/grid-edit-cell';
import { MuiGridHeader } from '../grid-header/grid-header';
import { MuiGridSlot } from '../grid-slot/grid-slot';
import { injectGridApiRef } from '../grid-api-ref/grid-api-ref';
import { MuiDataGrid } from './data-grid';

const columns = [{ field: 'name', headerName: 'Name' }];

describeWrapperContract({
  wrapper: MuiDataGrid,
  root: '.MuiDataGrid-root',
  // The grid root takes `id` through `slotProps.root`; its inner `role="grid"` element is labelled.
  ariaLabelTarget: '[role="grid"]',
  required: { rows: [{ id: 1, name: 'Ada' }], columns },
  inputs: {
    density: ['compact', 'comfortable'],
    loading: [true, false],
    checkboxSelection: [true, false],
    hideFooter: [true, false],
  },
});

const rows = [
  { id: 1, name: 'Ada', age: 36 },
  { id: 2, name: 'Grace', age: 85 },
];

@Component({
  imports: [MuiDataGrid, MuiGridCell, MuiGridEditCell, MuiGridHeader],
  template: `
    <mui-data-grid
      [rows]="rows"
      [columns]="columns"
      [(sortModel)]="sort"
      [(paginationModel)]="pagination"
      [pageSizeOptions]="[5]"
      [processRowUpdate]="update"
      (rowClick)="clicked.push($event.id)"
    >
      <ng-template muiGridHeader="name" let-params>Who ({{ params.colDef.field }})</ng-template>
      <ng-template muiGridCell="name" let-params>
        <b class="name-cell">{{ params.value }}!</b>
      </ng-template>
      <ng-template muiGridEditCell="age" let-params>
        <button
          class="edit-age"
          (click)="params.api.setEditCellValue({ id: params.id, field: 'age', value: 99 })"
        >
          set
        </button>
      </ng-template>
    </mui-data-grid>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Cells {
  readonly rows = rows;
  readonly columns = [
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'age', headerName: 'Age', type: 'number' as const, editable: true },
  ];
  readonly sort = signal<GridSortModel>([]);
  readonly pagination = signal({ page: 0, pageSize: 5 });
  readonly clicked: unknown[] = [];
  readonly updated: unknown[] = [];
  readonly update = (row: { id: number; age: number }) => {
    this.updated.push(row.age);
    return row;
  };
}

@Component({
  imports: [MuiDataGrid, MuiGridSlot],
  template: `
    <mui-data-grid [rows]="[]" [columns]="columns" [loading]="loading()">
      <ng-template muiGridSlot="noRowsOverlay"><i class="empty">Nothing here</i></ng-template>
      <ng-template muiGridSlot="loadingOverlay"><i class="busy">Please wait</i></ng-template>
      <ng-template muiGridSlot="toolbar"><span class="bar">Tools</span></ng-template>
    </mui-data-grid>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Overlays {
  readonly columns = [{ field: 'name' }];
  readonly loading = signal(false);
}

@Component({
  imports: [MuiDataGrid],
  template: `<mui-data-grid [rows]="rows" [columns]="columns" [apiRef]="grid.apiRef" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithApi {
  readonly rows = rows;
  readonly columns = [{ field: 'name' }];
  readonly grid = injectGridApiRef();
}

function cells(el: HTMLElement, field: string): HTMLElement[] {
  return [...el.querySelectorAll<HTMLElement>(`[role="gridcell"][data-field="${field}"]`)];
}

describe('MuiDataGrid', () => {
  it('renders the rows with the columns', async () => {
    const { el } = await renderHost(Cells);
    expect(cells(el, 'age').map((cell) => cell.textContent)).toEqual(['36', '85']);
  });

  it('renders a cell template in the cells of its column, with the cell params', async () => {
    const { el } = await renderHost(Cells);
    expect(cells(el, 'name').map((cell) => cell.textContent?.trim())).toEqual(['Ada!', 'Grace!']);
  });

  it('renders a header template in the column header', async () => {
    const { el } = await renderHost(Cells);
    const header = el.querySelector('[role="columnheader"][data-field="name"]');
    expect(header?.textContent).toContain('Who (name)');
  });

  it('renders an edit cell template and passes the edited value on through the api', async () => {
    const { el, host } = await renderHost(Cells);
    const cell = cells(el, 'age')[0];
    cell?.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await settle();
    el.querySelector<HTMLButtonElement>('.edit-age')?.click();
    await settle();
    cell?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await settle();
    expect(host.updated).toEqual([99]);
  });

  it('never mutates the columns of the user', async () => {
    const { host } = await renderHost(Cells);
    expect(host.columns[0]).toEqual({ field: 'name', headerName: 'Name', width: 150 });
  });

  it('updates [(sortModel)] when a header is clicked', async () => {
    const { el, host } = await renderHost(Cells);
    el.querySelector<HTMLElement>('[role="columnheader"][data-field="age"]')?.click();
    await settle();
    expect(host.sort()).toEqual([{ field: 'age', sort: 'asc' }]);
  });

  it('emits rowClick with the row params', async () => {
    const { el, host } = await renderHost(Cells);
    cells(el, 'age')[1]?.click();
    await settle();
    expect(host.clicked).toEqual([2]);
  });

  it('shows the toolbar, no-rows and loading templates in their slots', async () => {
    const { el, host } = await renderHost(Overlays);
    expect(el.querySelector('.bar')?.textContent).toBe('Tools');
    expect(el.querySelector('.empty')?.textContent).toBe('Nothing here');
    host.loading.set(true);
    await settle();
    expect(el.querySelector('.busy')?.textContent).toBe('Please wait');
  });

  it('fills the api ref and tells when it is ready', async () => {
    const { host } = await renderHost(WithApi);
    expect(host.grid.ready()).toBe(true);
    expect(host.grid.apiRef.current?.getRowsCount()).toBe(2);
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiTableBody } from '../table-body/table-body';
import { MuiTableCell } from '../table-cell/table-cell';
import { MuiTableContainer } from '../table-container/table-container';
import { MuiTableFooter } from '../table-footer/table-footer';
import { MuiTableHead } from '../table-head/table-head';
import { MuiTableRow } from '../table-row/table-row';
import { MuiTableSortLabel } from '../table-sort-label/table-sort-label';
import { MuiTable } from './table';

describeWrapperContract({
  wrapper: MuiTable,
  root: '.MuiTable-root',
  inputs: {
    size: ['small', 'medium'],
    padding: ['none', 'normal'],
    stickyHeader: [true, false],
  },
});

@Component({
  imports: [
    MuiTable,
    MuiTableContainer,
    MuiTableHead,
    MuiTableBody,
    MuiTableFooter,
    MuiTableRow,
    MuiTableCell,
  ],
  template: `<mui-table-container>
    <mui-table [size]="size()">
      <mui-table-head>
        <mui-table-row>
          <mui-table-cell>Dessert</mui-table-cell>
          <mui-table-cell align="right">Calories</mui-table-cell>
        </mui-table-row>
      </mui-table-head>
      <mui-table-body>
        @for (row of rows(); track row.name) {
          <mui-table-row>
            <mui-table-cell>{{ row.name }}</mui-table-cell>
            <mui-table-cell align="right">{{ row.calories }}</mui-table-cell>
          </mui-table-row>
        }
      </mui-table-body>
      <mui-table-footer>
        <mui-table-row><mui-table-cell [colSpan]="2">Total</mui-table-cell></mui-table-row>
      </mui-table-footer>
    </mui-table>
  </mui-table-container>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Basic {
  readonly size = signal<'small' | 'medium'>('medium');
  readonly rows = signal([
    { name: 'Frozen yoghurt', calories: 159 },
    { name: 'Eclair', calories: 262 },
  ]);
}

const texts = (el: HTMLElement, selector: string) =>
  Array.from(el.querySelectorAll(selector)).map((node) => node.textContent);

@Component({
  imports: [MuiTable, MuiTableHead, MuiTableBody, MuiTableRow, MuiTableCell, MuiTableSortLabel],
  template: `<mui-table>
    <mui-table-head>
      <mui-table-row>
        <mui-table-cell [sortDirection]="direction()">
          <mui-table-sort-label [active]="true" [direction]="direction()"
            >Name</mui-table-sort-label
          >
        </mui-table-cell>
      </mui-table-row>
    </mui-table-head>
    <mui-table-body>
      <mui-table-row [hover]="true" [selected]="picked()" (click)="clicks.set(clicks() + 1)">
        <mui-table-cell>Eclair</mui-table-cell>
      </mui-table-row>
    </mui-table-body>
  </mui-table>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Interactive {
  readonly direction = signal<'asc' | 'desc'>('asc');
  readonly picked = signal(false);
  readonly clicks = signal(0);
}

describe('MuiTable', () => {
  it('hears a click on a row and shows its selected state', async () => {
    const { el, host } = await renderHost(Interactive);
    await flush();
    el.querySelector<HTMLElement>('tbody > tr')!.click();
    host.picked.set(true);
    await flush();
    expect(host.clicks()).toBe(1);
    expect(el.querySelector('tbody > tr.Mui-selected')).not.toBeNull();
  });

  it('shows the sort direction in the header cell and in the sort label', async () => {
    const { el, host } = await renderHost(Interactive);
    await flush();
    expect(el.querySelector('th')?.getAttribute('aria-sort')).toBe('ascending');
    host.direction.set('desc');
    await flush();
    expect(el.querySelector('th')?.getAttribute('aria-sort')).toBe('descending');
    expect(el.querySelector('.MuiTableSortLabel-directionDesc')).not.toBeNull();
  });

  it('renders a real table: table > thead|tbody|tfoot > tr > th|td, with no wrapper in between', async () => {
    const { el } = await renderHost(Basic);
    await flush();
    expect(texts(el, 'table > thead > tr > th')).toEqual(['Dessert', 'Calories']);
    expect(texts(el, 'table > tbody > tr > td')).toEqual([
      'Frozen yoghurt',
      '159',
      'Eclair',
      '262',
    ]);
    expect(texts(el, 'table > tfoot > tr > td')).toEqual(['Total']);
    expect(el.querySelector('.MuiTableContainer-root table')).not.toBeNull();
  });

  it('adds and removes rows with @for', async () => {
    const { el, host } = await renderHost(Basic);
    host.rows.update((rows) => [...rows, { name: 'Cupcake', calories: 305 }]);
    await flush();
    expect(el.querySelectorAll('tbody > tr').length).toBe(3);
    host.rows.set([]);
    await flush();
    expect(el.querySelectorAll('tbody > tr').length).toBe(0);
  });

  it('gives the cells its size (React context) and the cells their alignment and span', async () => {
    const { el, host } = await renderHost(Basic);
    host.size.set('small');
    await flush();
    expect(el.querySelector('td.MuiTableCell-sizeSmall')).not.toBeNull();
    expect(el.querySelector('td.MuiTableCell-alignRight')?.textContent).toBe('159');
    expect(el.querySelector('tfoot td')?.getAttribute('colspan')).toBe('2');
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiTable } from '../table/table';
import { MuiTableFooter } from '../table-footer/table-footer';
import { MuiTableRow } from '../table-row/table-row';
import { MuiTablePagination } from './table-pagination';

describeWrapperContract({
  wrapper: MuiTablePagination,
  root: '.MuiTablePagination-root',
  required: { count: 100, page: 0, rowsPerPage: 10 },
  inputs: {
    count: [100, 50],
    labelRowsPerPage: ['Rows', 'Per page'],
    showFirstButton: [true, false],
    showLastButton: [true, false],
  },
});

@Component({
  imports: [MuiTable, MuiTableFooter, MuiTableRow, MuiTablePagination],
  template: `<mui-table>
    <mui-table-footer>
      <mui-table-row>
        <mui-table-pagination
          [count]="100"
          [(page)]="page"
          [(rowsPerPage)]="rowsPerPage"
          [rowsPerPageOptions]="[5, 10]"
        />
      </mui-table-row>
    </mui-table-footer>
  </mui-table>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class InTable {
  readonly page = signal(0);
  readonly rowsPerPage = signal(10);
}

describe('MuiTablePagination', () => {
  it('is a cell of the row it is in, and shows the range of the page', async () => {
    const { el } = await renderHost(InTable);
    await flush();
    expect(el.querySelector('tfoot > tr > td.MuiTablePagination-root')).not.toBeNull();
    expect(el.querySelector('.MuiTablePagination-displayedRows')?.textContent).toBe('1–10 of 100');
  });

  it('changes the page through the page model', async () => {
    const { el, host } = await renderHost(InTable);
    await flush();
    el.querySelector<HTMLElement>('[aria-label="Go to next page"]')!.click();
    await flush();
    expect(host.page()).toBe(1);
    expect(el.querySelector('.MuiTablePagination-displayedRows')?.textContent).toBe('11–20 of 100');
  });
});

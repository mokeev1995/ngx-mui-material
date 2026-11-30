import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPagination } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pagination-range-demo',
  imports: [MuiPagination],
  template: `
    <div style="display: grid; gap: 1rem">
      <mui-pagination [count]="11" [page]="6" [siblingCount]="0" />
      <mui-pagination [count]="11" [page]="6" [boundaryCount]="2" />
      <mui-pagination [count]="11" [page]="6" [showFirstButton]="true" [showLastButton]="true" />
      <mui-pagination [count]="11" [disabled]="true" />
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationRangeDemo {
  protected readonly t = t;
}

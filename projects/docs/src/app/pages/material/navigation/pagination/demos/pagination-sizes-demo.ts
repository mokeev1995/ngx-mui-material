import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPagination } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pagination-sizes-demo',
  imports: [MuiPagination],
  template: `
    <div style="display: grid; gap: 1rem">
      <mui-pagination [count]="10" size="small" />
      <mui-pagination [count]="10" />
      <mui-pagination [count]="10" size="large" />
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationSizesDemo {
  protected readonly t = t;
}

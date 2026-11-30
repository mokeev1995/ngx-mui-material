import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPagination } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pagination-variants-demo',
  imports: [MuiPagination],
  template: `
    <div style="display: grid; gap: 1rem">
      <mui-pagination [count]="10" variant="outlined" />
      <mui-pagination [count]="10" variant="outlined" color="primary" shape="rounded" />
      <mui-pagination [count]="10" color="secondary" shape="rounded" />
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationVariantsDemo {
  protected readonly t = t;
}

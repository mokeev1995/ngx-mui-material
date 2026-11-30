import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPagination } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pagination-basic-demo',
  imports: [MuiPagination],
  template: ` <mui-pagination [count]="10" /> `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationBasicDemo {
  protected readonly t = t;
}

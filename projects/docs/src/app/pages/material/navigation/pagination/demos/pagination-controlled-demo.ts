import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiPagination } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pagination-controlled-demo',
  imports: [MuiPagination],
  template: `
    <mui-pagination [count]="10" [(page)]="page" />
    <p>{{ t({ en: 'Page', ru: 'Страница' }) }}: {{ page() }}</p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationControlledDemo {
  protected readonly t = t;
  protected readonly page = signal<number | undefined>(3);
}

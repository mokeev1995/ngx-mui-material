import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-breadcrumbs-items-demo',
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography],
  template: `
    <mui-breadcrumbs>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Home', ru: 'Главная' })
      }}</mui-link>
      @for (part of path; track part) {
        <mui-link underline="hover" color="inherit" href="#">{{ part }}</mui-link>
      }
      <mui-typography color="text.primary">{{
        t({ en: 'Current page', ru: 'Текущая страница' })
      }}</mui-typography>
    </mui-breadcrumbs>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsItemsDemo {
  protected readonly t = t;
  protected readonly path = ['A', 'B', 'C'];
}

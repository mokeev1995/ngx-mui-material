import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-breadcrumbs-basic-demo',
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography],
  template: `
    <mui-breadcrumbs [aria-label]="t({ en: 'breadcrumb', ru: 'путь' })">
      <mui-link underline="hover" color="inherit" href="#">MUI</mui-link>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Core', ru: 'Ядро' })
      }}</mui-link>
      <mui-typography color="text.primary">{{
        t({ en: 'Breadcrumbs', ru: 'Хлебные крошки' })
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
export class BreadcrumbsBasicDemo {
  protected readonly t = t;
}

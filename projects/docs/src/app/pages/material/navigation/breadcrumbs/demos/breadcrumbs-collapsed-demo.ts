import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-breadcrumbs-collapsed-demo',
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography],
  template: `
    <mui-breadcrumbs [maxItems]="2" [expandText]="t({ en: 'Show path', ru: 'Показать весь путь' })">
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Home', ru: 'Главная' })
      }}</mui-link>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Catalog', ru: 'Каталог' })
      }}</mui-link>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Accessories', ru: 'Аксессуары' })
      }}</mui-link>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'New collection', ru: 'Новинки' })
      }}</mui-link>
      <mui-typography color="text.primary">{{ t({ en: 'Belts', ru: 'Ремни' }) }}</mui-typography>
    </mui-breadcrumbs>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsCollapsedDemo {
  protected readonly t = t;
}

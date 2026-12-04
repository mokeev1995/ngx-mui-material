import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-breadcrumbs-customization-demo',
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography],
  template: `
    <mui-breadcrumbs
      separator="›"
      [aria-label]="t({ en: 'breadcrumb', ru: 'путь' })"
      [sx]="{ bgcolor: 'action.hover', borderRadius: 1, px: 1.5, py: 0.5, display: 'inline-block' }"
    >
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Home', ru: 'Главная' })
      }}</mui-link>
      <mui-link underline="hover" color="inherit" href="#">{{
        t({ en: 'Catalog', ru: 'Каталог' })
      }}</mui-link>
      <mui-typography color="text.primary">{{ t({ en: 'Item', ru: 'Товар' }) }}</mui-typography>
    </mui-breadcrumbs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsCustomizationDemo {
  protected readonly t = t;
}

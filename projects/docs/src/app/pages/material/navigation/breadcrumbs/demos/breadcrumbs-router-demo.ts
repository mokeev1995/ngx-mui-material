import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBreadcrumbs, MuiLink, MuiTypography } from 'ngx-mui-material/material';
import { MuiRouterLink } from 'ngx-mui-material/router';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-breadcrumbs-router-demo',
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography, MuiRouterLink],
  template: `
    <mui-breadcrumbs [aria-label]="t({ en: 'breadcrumb', ru: 'путь' })">
      <mui-link underline="hover" color="inherit" muiRouterLink="/integration/forms">{{
        t({ en: 'Forms', ru: 'Формы' })
      }}</mui-link>
      <mui-link underline="hover" color="inherit" muiRouterLink="/integration/testing">{{
        t({ en: 'Testing', ru: 'Тестирование' })
      }}</mui-link>
      <mui-typography color="text.primary">{{
        t({ en: 'Router links', ru: 'Ссылки роутера' })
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
export class BreadcrumbsRouterDemo {
  protected readonly t = t;
}

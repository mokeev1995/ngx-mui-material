import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAppBar, MuiToolbar, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-fixed-demo',
  imports: [MuiAppBar, MuiToolbar, MuiTypography],
  template: `
    <div style="position: relative; height: 160px; overflow: auto; transform: translateZ(0)">
      <mui-app-bar position="fixed" [sx]="{ position: 'absolute' }">
        <mui-toolbar>
          <mui-typography variant="h6" component="div">{{
            t({ en: 'Fixed', ru: 'Закреплена' })
          }}</mui-typography>
        </mui-toolbar>
      </mui-app-bar>
      <div style="padding-top: 72px; height: 400px">
        {{
          t({ en: 'Scroll: the bar stays in place.', ru: 'Прокрутите: панель остаётся на месте.' })
        }}
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarFixedDemo {
  protected readonly t = t;
}

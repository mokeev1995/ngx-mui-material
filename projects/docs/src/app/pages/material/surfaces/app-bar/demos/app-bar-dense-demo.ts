import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAppBar, MuiToolbar, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-dense-demo',
  imports: [MuiAppBar, MuiToolbar, MuiTypography],
  template: `
    <mui-app-bar position="static">
      <mui-toolbar variant="dense">
        <mui-typography variant="h6">{{
          t({ en: 'Dense toolbar', ru: 'Плотная панель' })
        }}</mui-typography>
      </mui-toolbar>
    </mui-app-bar>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarDenseDemo {
  protected readonly t = t;
}

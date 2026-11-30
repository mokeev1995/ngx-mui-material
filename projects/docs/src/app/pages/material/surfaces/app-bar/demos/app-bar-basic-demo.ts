import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAppBar,
  MuiToolbar,
  MuiTypography,
  MuiButton,
  MuiIconButton,
  MuiSvgIcon,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-basic-demo',
  imports: [MuiAppBar, MuiToolbar, MuiTypography, MuiButton, MuiIconButton, MuiSvgIcon],
  template: `
    <mui-app-bar position="static">
      <mui-toolbar>
        <mui-icon-button color="inherit" aria-label="menu" [sx]="{ mr: 2 }">
          <mui-svg-icon path="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
        </mui-icon-button>
        <mui-typography variant="h6" component="div" [sx]="{ flexGrow: 1 }">
          {{ t({ en: 'News', ru: 'Новости' }) }}
        </mui-typography>
        <mui-button color="inherit">{{ t({ en: 'Login', ru: 'Войти' }) }}</mui-button>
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
export class AppBarBasicDemo {
  protected readonly t = t;
}

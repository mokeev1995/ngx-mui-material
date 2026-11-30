import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAppBar, MuiToolbar, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-colors-demo',
  imports: [MuiAppBar, MuiToolbar, MuiTypography],
  template: `
    @for (color of colors; track color) {
      <mui-app-bar position="static" [color]="color">
        <mui-toolbar
          ><mui-typography variant="h6">{{ color }}</mui-typography></mui-toolbar
        >
      </mui-app-bar>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarColorsDemo {
  protected readonly t = t;
  protected readonly colors = ['primary', 'secondary', 'default', 'transparent'] as const;
}

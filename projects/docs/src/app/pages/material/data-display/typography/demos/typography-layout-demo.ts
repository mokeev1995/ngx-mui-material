import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-typography-layout-demo',
  imports: [MuiTypography],
  template: `
    <mui-typography align="center" [gutterBottom]="true">{{
      t({ en: 'Centered, with a bottom margin', ru: 'По центру, с отступом снизу' })
    }}</mui-typography>
    <mui-typography align="right" color="text.secondary">{{
      t({ en: 'Aligned right, secondary color', ru: 'По правому краю, второстепенный цвет' })
    }}</mui-typography>
    <mui-typography [noWrap]="true" [sx]="{ width: 200 }">{{
      t({
        en: 'A long line that does not wrap and is cut with an ellipsis',
        ru: 'Длинная строка, которая не переносится и обрезается многоточием',
      })
    }}</mui-typography>
  `,
  styles: `
    :host {
      display: block;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypographyLayoutDemo {
  protected readonly t = t;
}

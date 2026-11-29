import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-color-demo',
  imports: [MuiButton],
  template: `
    <mui-button color="secondary">{{ t({ en: 'Secondary', ru: 'Вторичная' }) }}</mui-button>
    <mui-button variant="contained" color="success">{{
      t({ en: 'Success', ru: 'Успех' })
    }}</mui-button>
    <mui-button variant="outlined" color="error">{{ t({ en: 'Error', ru: 'Ошибка' }) }}</mui-button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonColorDemo {
  protected readonly t = t;
}

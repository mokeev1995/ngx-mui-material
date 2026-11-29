import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-basic-demo',
  imports: [MuiButton],
  template: `
    <mui-button variant="text">{{ t({ en: 'Text', ru: 'Текст' }) }}</mui-button>
    <mui-button variant="contained">{{ t({ en: 'Contained', ru: 'Залитая' }) }}</mui-button>
    <mui-button variant="outlined">{{ t({ en: 'Outlined', ru: 'Контурная' }) }}</mui-button>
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
export class ButtonBasicDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-outlined-demo',
  imports: [MuiButton],
  template: `
    <mui-button variant="outlined">{{ t({ en: 'Primary', ru: 'Основная' }) }}</mui-button>
    <mui-button variant="outlined" [disabled]="true">{{
      t({ en: 'Disabled', ru: 'Недоступна' })
    }}</mui-button>
    <mui-button variant="outlined" href="#outlined-buttons">{{
      t({ en: 'Link', ru: 'Ссылка' })
    }}</mui-button>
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
export class ButtonOutlinedDemo {
  protected readonly t = t;
}

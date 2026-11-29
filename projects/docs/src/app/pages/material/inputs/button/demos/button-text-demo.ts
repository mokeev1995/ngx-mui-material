import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-text-demo',
  imports: [MuiButton],
  template: `
    <mui-button>{{ t({ en: 'Primary', ru: 'Основная' }) }}</mui-button>
    <mui-button [disabled]="true">{{ t({ en: 'Disabled', ru: 'Недоступна' }) }}</mui-button>
    <mui-button href="#text-buttons">{{ t({ en: 'Link', ru: 'Ссылка' }) }}</mui-button>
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
export class ButtonTextDemo {
  protected readonly t = t;
}

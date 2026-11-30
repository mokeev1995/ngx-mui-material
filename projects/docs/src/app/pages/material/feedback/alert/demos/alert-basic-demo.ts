import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAlert } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-basic-demo',
  imports: [MuiAlert],
  template: `
    <mui-alert severity="error">{{
      t({ en: 'This is an error alert.', ru: 'Это сообщение об ошибке.' })
    }}</mui-alert>
    <mui-alert severity="warning">{{
      t({ en: 'This is a warning alert.', ru: 'Это предупреждение.' })
    }}</mui-alert>
    <mui-alert severity="info">{{
      t({ en: 'This is an info alert.', ru: 'Это информационное сообщение.' })
    }}</mui-alert>
    <mui-alert severity="success">{{
      t({ en: 'This is a success alert.', ru: 'Это сообщение об успехе.' })
    }}</mui-alert>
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
export class AlertBasicDemo {
  protected readonly t = t;
}

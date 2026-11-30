import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAlert, MuiAlertTitle } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-description-demo',
  imports: [MuiAlert, MuiAlertTitle],
  template: `
    <mui-alert severity="error">
      <mui-alert-title>{{ t({ en: 'Error', ru: 'Ошибка' }) }}</mui-alert-title>
      {{ t({ en: 'The file could not be saved.', ru: 'Не удалось сохранить файл.' }) }}
      <strong>{{ t({ en: 'Check your connection.', ru: 'Проверьте соединение.' }) }}</strong>
    </mui-alert>
    <mui-alert severity="success">
      <mui-alert-title>{{ t({ en: 'Success', ru: 'Готово' }) }}</mui-alert-title>
      {{ t({ en: 'Your changes were saved.', ru: 'Изменения сохранены.' }) }}
    </mui-alert>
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
export class AlertDescriptionDemo {
  protected readonly t = t;
}

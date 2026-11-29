import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-validation-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field
      [label]="t({ en: 'Error', ru: 'Ошибка' })"
      [error]="true"
      value="Hello"
      [helperText]="t({ en: 'Incorrect entry.', ru: 'Неверное значение.' })"
    />
    <mui-text-field
      [label]="t({ en: 'Check yourself', ru: 'Проверьте сами' })"
      [(value)]="text"
      [error]="text() !== '' && text().length < 3"
      [helperText]="
        text() !== '' && text().length < 3
          ? t({ en: 'Enter at least 3 characters', ru: 'Введите минимум 3 символа' })
          : ''
      "
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldValidationDemo {
  protected readonly t = t;
  protected readonly text = signal('');
}

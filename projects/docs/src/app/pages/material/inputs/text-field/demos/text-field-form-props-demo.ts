import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-form-props-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field
      [label]="t({ en: 'Required', ru: 'Обязательное' })"
      [required]="true"
      value="Hello"
    />
    <mui-text-field
      [label]="t({ en: 'Disabled', ru: 'Недоступное' })"
      [disabled]="true"
      value="Hello"
    />
    <mui-text-field
      [label]="t({ en: 'Read only', ru: 'Только чтение' })"
      [readonly]="true"
      value="Hello"
    />
    <mui-text-field
      [label]="t({ en: 'Password', ru: 'Пароль' })"
      type="password"
      autoComplete="current-password"
    />
    <mui-text-field [label]="t({ en: 'Number', ru: 'Число' })" type="number" />
    <mui-text-field
      [label]="t({ en: 'With helper text', ru: 'С подсказкой' })"
      [helperText]="t({ en: 'Some important text', ru: 'Важное пояснение' })"
    />
    <mui-text-field
      [label]="t({ en: 'Placeholder', ru: 'Подсказка в поле' })"
      [placeholder]="t({ en: 'Type here', ru: 'Введите текст' })"
    />
    <mui-text-field [label]="t({ en: 'Search', ru: 'Поиск' })" type="search" />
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
export class TextFieldFormPropsDemo {
  protected readonly t = t;
}

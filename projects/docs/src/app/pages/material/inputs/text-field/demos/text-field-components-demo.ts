import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiFilledInput,
  MuiFormControl,
  MuiFormHelperText,
  MuiInput,
  MuiInputLabel,
  MuiOutlinedInput,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-components-demo',
  imports: [
    MuiFormControl,
    MuiInputLabel,
    MuiInput,
    MuiOutlinedInput,
    MuiFilledInput,
    MuiFormHelperText,
  ],
  template: `
    <mui-form-control variant="standard">
      <mui-input-label htmlFor="components-input">{{
        t({ en: 'Name', ru: 'Имя' })
      }}</mui-input-label>
      <mui-input id="components-input" value="Composed" />
      <mui-form-helper-text>{{
        t({ en: 'Some important helper text', ru: 'Важная подсказка' })
      }}</mui-form-helper-text>
    </mui-form-control>
    <mui-form-control [disabled]="true" variant="standard">
      <mui-input-label htmlFor="components-disabled">{{
        t({ en: 'Name', ru: 'Имя' })
      }}</mui-input-label>
      <mui-input id="components-disabled" value="Disabled" />
      <mui-form-helper-text>{{ t({ en: 'Disabled', ru: 'Недоступно' }) }}</mui-form-helper-text>
    </mui-form-control>
    <mui-form-control [error]="true" variant="standard">
      <mui-input-label htmlFor="components-error">{{
        t({ en: 'Name', ru: 'Имя' })
      }}</mui-input-label>
      <mui-input id="components-error" value="Error" />
      <mui-form-helper-text>{{ t({ en: 'Error', ru: 'Ошибка' }) }}</mui-form-helper-text>
    </mui-form-control>
    <mui-form-control>
      <mui-input-label htmlFor="components-outlined">{{
        t({ en: 'Name', ru: 'Имя' })
      }}</mui-input-label>
      <mui-outlined-input
        id="components-outlined"
        [label]="t({ en: 'Name', ru: 'Имя' })"
        value="Outlined"
      />
    </mui-form-control>
    <mui-form-control variant="filled">
      <mui-input-label htmlFor="components-filled">{{
        t({ en: 'Name', ru: 'Имя' })
      }}</mui-input-label>
      <mui-filled-input id="components-filled" value="Filled" />
    </mui-form-control>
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
export class TextFieldComponentsDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiFormControl,
  MuiFormControlLabel,
  MuiFormHelperText,
  MuiFormLabel,
  MuiRadio,
  MuiRadioGroup,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-error-demo',
  imports: [
    MuiRadio,
    MuiRadioGroup,
    MuiFormControl,
    MuiFormControlLabel,
    MuiFormLabel,
    MuiFormHelperText,
    MuiButton,
  ],
  template: `
    <mui-form-control [error]="error()">
      <mui-form-label id="quiz-label">{{
        t({ en: 'Pick the answer', ru: 'Выберите ответ' })
      }}</mui-form-label>
      <mui-radio-group
        aria-labelledby="quiz-label"
        [(value)]="value"
        (valueChange)="error.set(false)"
      >
        <mui-form-control-label [label]="t({ en: 'Right', ru: 'Верный' })"
          ><mui-radio value="right"
        /></mui-form-control-label>
        <mui-form-control-label [label]="t({ en: 'Wrong', ru: 'Неверный' })"
          ><mui-radio value="wrong"
        /></mui-form-control-label>
      </mui-radio-group>
      <mui-form-helper-text>{{
        error()
          ? t({ en: 'Sorry, try again.', ru: 'Не угадали, ещё раз.' })
          : t({ en: 'Choose wisely', ru: 'Выбирайте вдумчиво' })
      }}</mui-form-helper-text>
    </mui-form-control>
    <mui-button variant="outlined" (click)="check()">{{
      t({ en: 'Check', ru: 'Проверить' })
    }}</mui-button>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioGroupErrorDemo {
  protected readonly t = t;
  protected readonly value = signal('');
  protected readonly error = signal(false);

  protected check(): void {
    this.error.set(this.value() !== 'right');
  }
}

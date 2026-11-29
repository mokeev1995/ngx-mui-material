import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControl,
  MuiFormControlLabel,
  MuiFormLabel,
  MuiRadio,
  MuiRadioGroup,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-basic-demo',
  imports: [MuiRadio, MuiRadioGroup, MuiFormControl, MuiFormControlLabel, MuiFormLabel],
  template: `
    <mui-form-control>
      <mui-form-label id="gender-label">{{ t({ en: 'Gender', ru: 'Пол' }) }}</mui-form-label>
      <mui-radio-group aria-labelledby="gender-label" [(value)]="value">
        <mui-form-control-label [label]="t({ en: 'Female', ru: 'Женский' })"
          ><mui-radio value="female"
        /></mui-form-control-label>
        <mui-form-control-label [label]="t({ en: 'Male', ru: 'Мужской' })"
          ><mui-radio value="male"
        /></mui-form-control-label>
        <mui-form-control-label [label]="t({ en: 'Other', ru: 'Другой' })"
          ><mui-radio value="other"
        /></mui-form-control-label>
      </mui-radio-group>
    </mui-form-control>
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
export class RadioGroupBasicDemo {
  protected readonly t = t;
  protected readonly value = signal('female');
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-controlled-demo',
  imports: [MuiRadio, MuiRadioGroup, MuiFormControlLabel],
  template: `
    <mui-radio-group [(value)]="value" aria-label="gender">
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
    <span>{{ t({ en: 'Chosen:', ru: 'Выбрано:' }) }} {{ value() }}</span>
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
export class RadioGroupControlledDemo {
  protected readonly t = t;
  protected readonly value = signal('male');
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiFormControlLabel, MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-direction-demo',
  imports: [MuiRadio, MuiRadioGroup, MuiFormControlLabel],
  template: `
    <mui-radio-group [row]="true" aria-label="gender" value="female">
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
export class RadioGroupDirectionDemo {
  protected readonly t = t;
}

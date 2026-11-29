import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox, MuiFormControlLabel } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-label-demo',
  imports: [MuiCheckbox, MuiFormControlLabel],
  template: `
    <mui-form-control-label [label]="t({ en: 'Label', ru: 'Метка' })"
      ><mui-checkbox [checked]="true"
    /></mui-form-control-label>
    <mui-form-control-label [label]="t({ en: 'Required', ru: 'Обязательное' })" [required]="true"
      ><mui-checkbox
    /></mui-form-control-label>
    <mui-form-control-label [label]="t({ en: 'Disabled', ru: 'Недоступно' })" [disabled]="true"
      ><mui-checkbox
    /></mui-form-control-label>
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
export class CheckboxLabelDemo {
  protected readonly t = t;
}

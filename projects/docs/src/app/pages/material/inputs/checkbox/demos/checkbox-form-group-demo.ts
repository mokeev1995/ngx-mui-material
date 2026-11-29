import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiCheckbox,
  MuiFormControl,
  MuiFormControlLabel,
  MuiFormGroup,
  MuiFormHelperText,
  MuiFormLabel,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-form-group-demo',
  imports: [
    MuiCheckbox,
    MuiFormControlLabel,
    MuiFormControl,
    MuiFormGroup,
    MuiFormLabel,
    MuiFormHelperText,
  ],
  template: `
    <mui-form-control>
      <mui-form-label>{{
        t({ en: 'Assign responsibility', ru: 'Назначьте ответственных' })
      }}</mui-form-label>
      <mui-form-group>
        <mui-form-control-label label="Anna"
          ><mui-checkbox [(checked)]="anna"
        /></mui-form-control-label>
        <mui-form-control-label label="Boris"
          ><mui-checkbox [(checked)]="boris"
        /></mui-form-control-label>
        <mui-form-control-label label="Clara"
          ><mui-checkbox [(checked)]="clara"
        /></mui-form-control-label>
      </mui-form-group>
      <mui-form-helper-text>{{ t({ en: 'Be careful', ru: 'Осторожнее' }) }}</mui-form-helper-text>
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
export class CheckboxFormGroupDemo {
  protected readonly t = t;
  protected readonly anna = signal(true);
  protected readonly boris = signal(false);
  protected readonly clara = signal(false);
}

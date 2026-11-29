import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControl,
  MuiFormControlLabel,
  MuiFormGroup,
  MuiFormHelperText,
  MuiFormLabel,
  MuiSwitch,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-form-group-demo',
  imports: [
    MuiSwitch,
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
          ><mui-switch [(checked)]="anna"
        /></mui-form-control-label>
        <mui-form-control-label label="Boris"
          ><mui-switch [(checked)]="boris"
        /></mui-form-control-label>
        <mui-form-control-label label="Clara"
          ><mui-switch [(checked)]="clara"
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
export class SwitchFormGroupDemo {
  protected readonly t = t;
  protected readonly anna = signal(true);
  protected readonly boris = signal(false);
  protected readonly clara = signal(false);
}

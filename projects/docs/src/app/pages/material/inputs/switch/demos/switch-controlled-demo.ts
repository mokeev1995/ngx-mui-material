import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-controlled-demo',
  imports: [MuiSwitch, MuiFormControlLabel],
  template: `
    <mui-form-control-label [label]="t({ en: 'Controlled', ru: 'Управляемый' })"
      ><mui-switch [(checked)]="checked"
    /></mui-form-control-label>
    <span>{{
      checked() ? t({ en: 'on', ru: 'включено' }) : t({ en: 'off', ru: 'выключено' })
    }}</span>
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
export class SwitchControlledDemo {
  protected readonly t = t;
  protected readonly checked = signal(true);
}

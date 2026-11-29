import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-basic-demo',
  imports: [MuiSwitch],
  template: `
    <mui-switch [checked]="true" aria-label="checked" />
    <mui-switch aria-label="unchecked" />
    <mui-switch [disabled]="true" aria-label="disabled" />
    <mui-switch [disabled]="true" [checked]="true" aria-label="disabled checked" />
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
export class SwitchBasicDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-color-demo',
  imports: [MuiSwitch],
  template: `
    <mui-switch [checked]="true" color="primary" aria-label="primary" />
    <mui-switch [checked]="true" color="secondary" aria-label="secondary" />
    <mui-switch [checked]="true" color="success" aria-label="success" />
    <mui-switch [checked]="true" color="warning" aria-label="warning" />
    <mui-switch [checked]="true" color="error" aria-label="error" />
    <mui-switch [checked]="true" color="info" aria-label="info" />
    <mui-switch [checked]="true" color="default" aria-label="default" />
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
export class SwitchColorDemo {
  protected readonly t = t;
}

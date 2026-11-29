import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-size-demo',
  imports: [MuiSwitch],
  template: `
    <mui-switch size="small" [checked]="true" aria-label="small" />
    <mui-switch [checked]="true" aria-label="medium" />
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
export class SwitchSizeDemo {
  protected readonly t = t;
}

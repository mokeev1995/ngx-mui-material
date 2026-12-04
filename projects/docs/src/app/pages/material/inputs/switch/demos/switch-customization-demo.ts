import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-customization-demo',
  imports: [MuiSwitch],
  template: `
    <mui-switch
      [checked]="true"
      aria-label="custom color"
      [sx]="{
        '& .MuiSwitch-switchBase.Mui-checked': { color: 'deeppink' },
        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: 'deeppink' },
      }"
    />
    <mui-switch [checked]="true" aria-label="custom icons" checkedIcon="✓" icon="✕" />
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwitchCustomizationDemo {
  protected readonly t = t;
}

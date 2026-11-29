import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-size-demo',
  imports: [MuiRadio, MuiRadioGroup],
  template: `
    <mui-radio-group [row]="true" aria-label="size" value="small">
      <mui-radio value="small" size="small" aria-label="small" />
      <mui-radio value="medium" aria-label="medium" />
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
export class RadioGroupSizeDemo {
  protected readonly t = t;
}

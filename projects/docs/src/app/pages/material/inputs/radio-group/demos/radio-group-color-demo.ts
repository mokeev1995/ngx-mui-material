import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-color-demo',
  imports: [MuiRadio, MuiRadioGroup],
  template: `
    <mui-radio-group [row]="true" aria-label="color" value="primary">
      <mui-radio value="primary" color="primary" aria-label="primary" />
      <mui-radio value="secondary" color="secondary" aria-label="secondary" />
      <mui-radio value="success" color="success" aria-label="success" />
      <mui-radio value="warning" color="warning" aria-label="warning" />
      <mui-radio value="error" color="error" aria-label="error" />
      <mui-radio value="info" color="info" aria-label="info" />
      <mui-radio value="default" color="default" aria-label="default" />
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
export class RadioGroupColorDemo {
  protected readonly t = t;
}

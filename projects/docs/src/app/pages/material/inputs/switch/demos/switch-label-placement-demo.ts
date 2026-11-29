import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-switch-label-placement-demo',
  imports: [MuiSwitch, MuiFormControlLabel],
  template: `
    <mui-form-control-label label="end" labelPlacement="end"><mui-switch /></mui-form-control-label>
    <mui-form-control-label label="start" labelPlacement="start"
      ><mui-switch
    /></mui-form-control-label>
    <mui-form-control-label label="top" labelPlacement="top"><mui-switch /></mui-form-control-label>
    <mui-form-control-label label="bottom" labelPlacement="bottom"
      ><mui-switch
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
export class SwitchLabelPlacementDemo {
  protected readonly t = t;
}

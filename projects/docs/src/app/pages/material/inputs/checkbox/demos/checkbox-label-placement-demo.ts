import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox, MuiFormControlLabel } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-label-placement-demo',
  imports: [MuiCheckbox, MuiFormControlLabel],
  template: `
    <mui-form-control-label label="end" labelPlacement="end"
      ><mui-checkbox
    /></mui-form-control-label>
    <mui-form-control-label label="start" labelPlacement="start"
      ><mui-checkbox
    /></mui-form-control-label>
    <mui-form-control-label label="top" labelPlacement="top"
      ><mui-checkbox
    /></mui-form-control-label>
    <mui-form-control-label label="bottom" labelPlacement="bottom"
      ><mui-checkbox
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
export class CheckboxLabelPlacementDemo {
  protected readonly t = t;
}

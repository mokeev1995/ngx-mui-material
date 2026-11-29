import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiFormControlLabel, MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-label-placement-demo',
  imports: [MuiRadio, MuiRadioGroup, MuiFormControlLabel],
  template: `
    <mui-radio-group [row]="true" aria-label="placement" value="end">
      <mui-form-control-label label="end" labelPlacement="end"
        ><mui-radio value="end"
      /></mui-form-control-label>
      <mui-form-control-label label="start" labelPlacement="start"
        ><mui-radio value="start"
      /></mui-form-control-label>
      <mui-form-control-label label="top" labelPlacement="top"
        ><mui-radio value="top"
      /></mui-form-control-label>
      <mui-form-control-label label="bottom" labelPlacement="bottom"
        ><mui-radio value="bottom"
      /></mui-form-control-label>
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
export class RadioGroupLabelPlacementDemo {
  protected readonly t = t;
}

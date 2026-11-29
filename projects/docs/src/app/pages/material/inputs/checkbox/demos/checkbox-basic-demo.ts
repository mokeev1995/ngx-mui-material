import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-basic-demo',
  imports: [MuiCheckbox],
  template: `
    <mui-checkbox [checked]="true" aria-label="checked" />
    <mui-checkbox aria-label="unchecked" />
    <mui-checkbox [disabled]="true" aria-label="disabled" />
    <mui-checkbox [disabled]="true" [checked]="true" aria-label="disabled checked" />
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
export class CheckboxBasicDemo {
  protected readonly t = t;
}

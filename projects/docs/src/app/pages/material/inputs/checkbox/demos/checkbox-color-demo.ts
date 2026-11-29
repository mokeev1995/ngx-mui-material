import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-color-demo',
  imports: [MuiCheckbox],
  template: `
    <mui-checkbox [checked]="true" color="primary" aria-label="primary" />
    <mui-checkbox [checked]="true" color="secondary" aria-label="secondary" />
    <mui-checkbox [checked]="true" color="success" aria-label="success" />
    <mui-checkbox [checked]="true" color="warning" aria-label="warning" />
    <mui-checkbox [checked]="true" color="error" aria-label="error" />
    <mui-checkbox [checked]="true" color="info" aria-label="info" />
    <mui-checkbox [checked]="true" color="default" aria-label="default" />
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
export class CheckboxColorDemo {
  protected readonly t = t;
}

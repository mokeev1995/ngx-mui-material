import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-size-demo',
  imports: [MuiCheckbox],
  template: `
    <mui-checkbox size="small" [checked]="true" aria-label="small" />
    <mui-checkbox [checked]="true" aria-label="medium" />
    <mui-checkbox
      [checked]="true"
      [sx]="{ '& .MuiSvgIcon-root': { fontSize: 36 } }"
      aria-label="large"
    />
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
export class CheckboxSizeDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCheckbox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-customization-demo',
  imports: [MuiCheckbox],
  template: `
    <mui-checkbox
      [checked]="true"
      aria-label="custom color"
      [sx]="{ color: 'pink', '&.Mui-checked': { color: 'deeppink' } }"
    />
    <mui-checkbox
      [checked]="true"
      aria-label="custom size"
      [sx]="{ '& .MuiSvgIcon-root': { fontSize: 36 } }"
    />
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
export class CheckboxCustomizationDemo {
  protected readonly t = t;
}

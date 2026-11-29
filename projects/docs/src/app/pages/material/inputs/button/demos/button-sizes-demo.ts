import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-sizes-demo',
  imports: [MuiButton],
  template: `
    @for (variant of variants; track variant) {
      <div class="row">
        @for (size of sizes; track size) {
          <mui-button [variant]="variant" [size]="size">{{ labels[size] }}</mui-button>
        }
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 16px;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonSizesDemo {
  protected readonly t = t;
  protected readonly variants = ['text', 'outlined', 'contained'] as const;
  protected readonly sizes = ['small', 'medium', 'large'] as const;
  protected readonly labels = {
    small: t({ en: 'Small', ru: 'Маленькая' }),
    medium: t({ en: 'Medium', ru: 'Средняя' }),
    large: t({ en: 'Large', ru: 'Большая' }),
  };
}

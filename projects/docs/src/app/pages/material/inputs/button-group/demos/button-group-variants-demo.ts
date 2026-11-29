import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-variants-demo',
  imports: [MuiButtonGroup, MuiButton],
  template: `
    @for (variant of variants; track variant) {
      <mui-button-group [variant]="variant" [aria-label]="variant">
        <mui-button>{{ t({ en: 'One', ru: 'Один' }) }}</mui-button>
        <mui-button>{{ t({ en: 'Two', ru: 'Два' }) }}</mui-button>
        <mui-button>{{ t({ en: 'Three', ru: 'Три' }) }}</mui-button>
      </mui-button-group>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGroupVariantsDemo {
  protected readonly t = t;
  protected readonly variants = ['outlined', 'text', 'contained'] as const;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAlert } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-variants-demo',
  imports: [MuiAlert],
  template: `
    @for (variant of variants; track variant) {
      <mui-alert severity="success" [variant]="variant">{{ variant }}</mui-alert>
      <mui-alert severity="error" [variant]="variant">{{ variant }}</mui-alert>
    }
    <mui-alert severity="success" color="warning">
      {{ t({ en: 'A success alert in the warning color.', ru: 'Успех в цвете предупреждения.' }) }}
    </mui-alert>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertVariantsDemo {
  protected readonly t = t;
  protected readonly variants = ['standard', 'outlined', 'filled'] as const;
}

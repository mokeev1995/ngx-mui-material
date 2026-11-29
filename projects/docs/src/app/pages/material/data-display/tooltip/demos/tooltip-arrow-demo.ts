import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-arrow-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip [title]="t({ en: 'Add', ru: 'Добавить' })" [arrow]="true">
      <mui-button>{{ t({ en: 'Arrow', ru: 'Со стрелкой' }) }}</mui-button>
    </mui-tooltip>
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
export class TooltipArrowDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-disabled-demo',
  imports: [MuiTooltip, MuiButton],
  template: `
    <mui-tooltip
      [title]="
        t({
          en: 'A disabled button gets no mouse events; the tooltip listens on the wrapper around it',
          ru: 'Выключенная кнопка не получает событий мыши; подсказка слушает обёртку вокруг неё',
        })
      "
    >
      <mui-button [disabled]="true">{{ t({ en: 'Disabled', ru: 'Выключена' }) }}</mui-button>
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
export class TooltipDisabledDemo {
  protected readonly t = t;
}

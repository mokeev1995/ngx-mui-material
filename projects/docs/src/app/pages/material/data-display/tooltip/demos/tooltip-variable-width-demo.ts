import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiTooltip } from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-variable-width-demo',
  imports: [MuiTooltip, MuiButton, ReactSlot],
  template: `
    <mui-tooltip>
      <ng-template reactSlot="title">
        <b>{{ t({ en: 'Rich title', ru: 'Сложный заголовок' }) }}</b><br />
        {{ t({ en: 'with a second line and markup.', ru: 'со второй строкой и разметкой.' }) }}
      </ng-template>
      <mui-button>{{ t({ en: 'Template title', ru: 'Заголовок-шаблон' }) }}</mui-button>
    </mui-tooltip>
    <mui-tooltip
      [title]="
        t({
          en: 'A long text wraps within the maximum width of the tooltip, so it stays readable instead of running over the screen.',
          ru: 'Длинный текст переносится по максимальной ширине подсказки и остаётся читаемым, а не уезжает за экран.',
        })
      "
    >
      <mui-button>{{ t({ en: 'Long text', ru: 'Длинный текст' }) }}</mui-button>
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
export class TooltipVariableWidthDemo {
  protected readonly t = t;
}

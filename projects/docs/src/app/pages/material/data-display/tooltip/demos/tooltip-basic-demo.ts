import { ChangeDetectionStrategy, Component } from '@angular/core';
import DeleteIcon from '@mui/icons-material/Delete';
import { MuiIconButton, MuiTooltip } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-tooltip-basic-demo',
  imports: [MuiTooltip, MuiIconButton, ReactComponentHost],
  template: `
    <mui-tooltip [title]="t({ en: 'Delete', ru: 'Удалить' })">
      <mui-icon-button [aria-label]="t({ en: 'Delete', ru: 'Удалить' })"
        ><react-component [component]="DeleteIcon"
      /></mui-icon-button>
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
export class TooltipBasicDemo {
  protected readonly t = t;
  protected readonly DeleteIcon = DeleteIcon;
}

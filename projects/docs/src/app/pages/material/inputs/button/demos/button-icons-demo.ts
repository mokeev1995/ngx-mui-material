import { ChangeDetectionStrategy, Component } from '@angular/core';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { MuiButton } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-icons-demo',
  imports: [MuiButton, ReactComponentHost, ReactSlot],
  template: `
    <mui-button variant="outlined">
      <ng-template reactSlot="startIcon"><react-component [component]="DeleteIcon" /></ng-template>
      {{ t({ en: 'Delete', ru: 'Удалить' }) }}
    </mui-button>
    <mui-button variant="contained">
      <ng-template reactSlot="endIcon"><react-component [component]="SendIcon" /></ng-template>
      {{ t({ en: 'Send', ru: 'Отправить' }) }}
    </mui-button>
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
export class ButtonIconsDemo {
  protected readonly t = t;
  protected readonly DeleteIcon = DeleteIcon;
  protected readonly SendIcon = SendIcon;
}

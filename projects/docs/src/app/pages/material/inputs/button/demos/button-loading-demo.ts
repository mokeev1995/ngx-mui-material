import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import { MuiButton } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-loading-demo',
  imports: [MuiButton, ReactComponentHost, ReactSlot],
  template: `
    <mui-button variant="outlined" [loading]="loading()" (click)="loading.set(!loading())">
      {{ t({ en: 'Submit', ru: 'Отправить' }) }}
    </mui-button>
    <mui-button variant="outlined" [loading]="true" loadingIndicator="…">
      {{ t({ en: 'Fetch data', ru: 'Загрузить' }) }}
    </mui-button>
    <mui-button variant="contained" [loading]="true" loadingPosition="end">
      <ng-template reactSlot="endIcon"><react-component [component]="SendIcon" /></ng-template>
      {{ t({ en: 'Send', ru: 'Отправить' }) }}
    </mui-button>
    <mui-button variant="outlined" [loading]="true" loadingPosition="start">
      <ng-template reactSlot="startIcon"><react-component [component]="SaveIcon" /></ng-template>
      {{ t({ en: 'Save', ru: 'Сохранить' }) }}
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
export class ButtonLoadingDemo {
  protected readonly t = t;
  protected readonly SendIcon = SendIcon;
  protected readonly SaveIcon = SaveIcon;
  protected readonly loading = signal(false);
}

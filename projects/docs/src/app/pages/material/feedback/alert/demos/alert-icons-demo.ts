import { ChangeDetectionStrategy, Component } from '@angular/core';
import CheckIcon from '@mui/icons-material/Check';
import { MuiAlert } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-icons-demo',
  imports: [MuiAlert, ReactComponentHost, ReactSlot],
  template: `
    <mui-alert severity="success">
      {{ t({ en: 'A custom icon.', ru: 'Своя иконка.' }) }}
      <ng-template reactSlot="icon"
        ><react-component [component]="CheckIcon" fontSize="inherit"
      /></ng-template>
    </mui-alert>
    <mui-alert severity="success" [icon]="false">
      {{ t({ en: 'No icon.', ru: 'Без иконки.' }) }}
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
export class AlertIconsDemo {
  protected readonly t = t;
  protected readonly CheckIcon = CheckIcon;
}

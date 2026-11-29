import { ChangeDetectionStrategy, Component } from '@angular/core';
import FaceIcon from '@mui/icons-material/Face';
import { MuiChip } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-adornments-demo',
  imports: [MuiChip, ReactComponentHost, ReactSlot],
  template: `
    <mui-chip label="With avatar" variant="outlined">
      <ng-template reactSlot="avatar"><span class="avatar">M</span></ng-template>
    </mui-chip>
    <mui-chip [label]="t({ en: 'With icon', ru: 'С иконкой' })">
      <ng-template reactSlot="icon"><react-component [component]="FaceIcon" /></ng-template>
    </mui-chip>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
    .avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      margin-left: 5px;
      border-radius: 50%;
      background: #1976d2;
      color: white;
      font-size: 0.75rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipAdornmentsDemo {
  protected readonly t = t;
  protected readonly FaceIcon = FaceIcon;
}

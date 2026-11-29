import { ChangeDetectionStrategy, Component } from '@angular/core';
import DoneIcon from '@mui/icons-material/Done';
import { MuiChip } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-custom-delete-icon-demo',
  imports: [MuiChip, ReactComponentHost, ReactSlot],
  template: `
    <mui-chip
      [label]="t({ en: 'Custom delete icon', ru: 'Своя иконка удаления' })"
      [deletable]="true"
    >
      <ng-template reactSlot="deleteIcon"><react-component [component]="DoneIcon" /></ng-template>
    </mui-chip>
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
export class ChipCustomDeleteIconDemo {
  protected readonly t = t;
  protected readonly DoneIcon = DoneIcon;
}

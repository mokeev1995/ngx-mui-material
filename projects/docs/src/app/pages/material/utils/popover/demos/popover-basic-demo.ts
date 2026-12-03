import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiPopover, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-popover-basic-demo',
  imports: [MuiButton, MuiPopover, MuiTypography],
  template: `
    <mui-button #anchor variant="contained" (click)="open.set(true)">
      {{ t({ en: 'Open popover', ru: 'Открыть поповер' }) }}
    </mui-button>
    <mui-popover
      [open]="open()"
      [anchorEl]="anchor.react.ref()"
      [anchorOrigin]="{ vertical: 'bottom', horizontal: 'left' }"
      (closed)="open.set(false)"
    >
      <mui-typography [sx]="{ p: 2 }">
        {{ t({ en: 'The content of the popover.', ru: 'Содержимое поповера.' }) }}
      </mui-typography>
    </mui-popover>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopoverBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}

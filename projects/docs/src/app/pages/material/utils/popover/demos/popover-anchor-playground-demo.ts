import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiPopover, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-popover-anchor-playground-demo',
  imports: [MuiButton, MuiPopover, MuiTypography],
  template: `
    <mui-button #anchor variant="outlined" (click)="open.set(true)">
      {{
        t({
          en: 'Open: grows from the top right corner',
          ru: 'Открыть: растёт из правого верхнего угла',
        })
      }}
    </mui-button>
    <mui-popover
      [open]="open()"
      [anchorEl]="anchor.react.ref()"
      [anchorOrigin]="{ vertical: 'top', horizontal: 'right' }"
      [transformOrigin]="{ vertical: 'top', horizontal: 'left' }"
      (closed)="open.set(false)"
    >
      <mui-typography [sx]="{ p: 2 }">
        {{
          t({
            en: 'anchorOrigin is the point of the button, transformOrigin the point of the popover.',
            ru: 'anchorOrigin — точка кнопки, transformOrigin — точка поповера.',
          })
        }}
      </mui-typography>
    </mui-popover>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopoverAnchorPlaygroundDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}

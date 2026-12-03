import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiPopper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-popper-basic-demo',
  imports: [MuiBox, MuiButton, MuiPopper],
  template: `
    <mui-button #anchor variant="outlined" (click)="open.update((value) => !value)">
      {{ t({ en: 'Toggle popper', ru: 'Показать поппер' }) }}
    </mui-button>
    <mui-popper [open]="open()" [anchorEl]="anchor.react.ref()">
      <mui-box [sx]="{ border: 1, p: 1, bgcolor: 'background.paper' }">
        {{ t({ en: 'The content of the popper.', ru: 'Содержимое поппера.' }) }}
      </mui-box>
    </mui-popper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopperBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}

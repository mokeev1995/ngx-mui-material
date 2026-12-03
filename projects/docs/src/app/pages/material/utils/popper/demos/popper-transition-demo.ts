import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiFade, MuiPopper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-popper-transition-demo',
  imports: [MuiBox, MuiButton, MuiFade, MuiPopper],
  template: `
    <mui-button #anchor variant="outlined" (click)="open.update((value) => !value)">
      {{ t({ en: 'Toggle with a fade', ru: 'Показать с затуханием' }) }}
    </mui-button>
    <mui-popper [open]="open()" [anchorEl]="anchor.react.ref()" [keepMounted]="true">
      <mui-fade [in]="open()">
        <mui-box [sx]="{ border: 1, p: 1, bgcolor: 'background.paper' }">
          {{ t({ en: 'A fade inside the popper.', ru: 'Затухание внутри поппера.' }) }}
        </mui-box>
      </mui-fade>
    </mui-popper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopperTransitionDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}

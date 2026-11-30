import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBackdrop, MuiButton, MuiCircularProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-backdrop-basic-demo',
  imports: [MuiBackdrop, MuiButton, MuiCircularProgress],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Show the backdrop', ru: 'Показать подложку' }) }}
    </mui-button>
    <mui-backdrop [open]="open()" [sx]="{ color: '#fff', zIndex: 1301 }" (click)="open.set(false)">
      <mui-circular-progress color="inherit" />
    </mui-backdrop>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackdropBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}

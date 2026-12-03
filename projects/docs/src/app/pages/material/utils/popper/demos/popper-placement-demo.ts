import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiButtonGroup, MuiPopper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

type Placement = 'top' | 'right' | 'bottom' | 'left';

@Component({
  selector: 'docs-popper-placement-demo',
  imports: [MuiBox, MuiButton, MuiButtonGroup, MuiPopper],
  template: `
    <span #anchor class="anchor">
      {{ t({ en: 'Anchor element', ru: 'Опорный элемент' }) }}
    </span>
    <mui-popper [open]="true" [anchorEl]="anchor" [placement]="placement()">
      <mui-box [sx]="{ border: 1, p: 1, bgcolor: 'background.paper' }">
        {{ placement() }}
      </mui-box>
    </mui-popper>
    <mui-box [sx]="{ mt: 8 }">
      <mui-button-group>
        @for (item of placements; track item) {
          <mui-button (click)="placement.set(item)">{{ item }}</mui-button>
        }
      </mui-button-group>
    </mui-box>
  `,
  styles: `
    :host {
      display: block;
      padding: 40px 80px;
    }
    .anchor {
      display: inline-block;
      padding: 8px;
      border: 1px solid currentColor;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopperPlacementDemo {
  protected readonly t = t;
  protected readonly placements: Placement[] = ['top', 'right', 'bottom', 'left'];
  protected readonly placement = signal<Placement>('top');
}

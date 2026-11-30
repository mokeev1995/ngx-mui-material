import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiDrawer } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-drawer-anchor-demo',
  imports: [MuiButton, MuiDrawer],
  template: `
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap">
      @for (side of sides; track side) {
        <mui-button variant="outlined" (click)="anchor.set(side); open.set(true)">{{
          side
        }}</mui-button>
      }
    </div>
    <mui-drawer [open]="open()" [anchor]="anchor()" (closed)="open.set(false)">
      <div style="padding: 1rem; min-width: 220px; min-height: 120px">
        {{ t({ en: 'This drawer slides in from', ru: 'Панель выезжает с края' }) }}: {{ anchor() }}
      </div>
    </mui-drawer>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerAnchorDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly anchor = signal<'left' | 'right' | 'top' | 'bottom'>('left');
  protected readonly sides = ['left', 'right', 'top', 'bottom'] as const;
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

interface Origin {
  readonly vertical: 'top' | 'bottom';
  readonly horizontal: 'left' | 'center' | 'right';
}

@Component({
  selector: 'docs-snackbar-positioned-demo',
  imports: [MuiButton, MuiSnackbar],
  template: `
    @for (origin of origins; track origin.vertical + origin.horizontal) {
      <mui-button variant="outlined" size="small" (click)="show(origin)">
        {{ origin.vertical }} {{ origin.horizontal }}
      </mui-button>
    }
    <mui-snackbar
      [open]="open()"
      [anchorOrigin]="anchor()"
      [autoHideDuration]="3000"
      [message]="t({ en: 'I love snacks', ru: 'Люблю перекусить' })"
      (closed)="open.set(false)"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarPositionedDemo {
  protected readonly t = t;
  protected readonly origins: readonly Origin[] = [
    { vertical: 'top', horizontal: 'left' },
    { vertical: 'top', horizontal: 'center' },
    { vertical: 'top', horizontal: 'right' },
    { vertical: 'bottom', horizontal: 'left' },
    { vertical: 'bottom', horizontal: 'center' },
    { vertical: 'bottom', horizontal: 'right' },
  ];
  protected readonly open = signal(false);
  protected readonly anchor = signal<Origin>(this.origins[4] as Origin);

  protected show(origin: Origin): void {
    this.anchor.set(origin);
    this.open.set(true);
  }
}

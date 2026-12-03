import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiPopover, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-popover-hover-demo',
  imports: [MuiPopover, MuiTypography],
  template: `
    <span #target class="target" (mouseenter)="anchor.set(target)" (mouseleave)="anchor.set(null)">
      {{ t({ en: 'Hover with a mouse', ru: 'Наведите курсор' }) }}
    </span>
    <mui-popover
      [open]="anchor() !== null"
      [anchorEl]="anchor()"
      [anchorOrigin]="{ vertical: 'bottom', horizontal: 'left' }"
      [disableRestoreFocus]="true"
      [sx]="{ pointerEvents: 'none' }"
      (closed)="anchor.set(null)"
    >
      <mui-typography [sx]="{ p: 1 }">
        {{ t({ en: 'I use Popover.', ru: 'Я — Popover.' }) }}
      </mui-typography>
    </mui-popover>
  `,
  styles: `
    :host {
      display: block;
    }
    .target {
      display: inline-block;
      padding: 8px 12px;
      border: 1px dashed currentColor;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopoverHoverDemo {
  protected readonly t = t;
  protected readonly anchor = signal<HTMLElement | null>(null);
}

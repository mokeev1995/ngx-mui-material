import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiPaper, MuiPopper, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

/** What Popper.js needs from an anchor: where it is. A virtual element is not a DOM node. */
interface VirtualElement {
  getBoundingClientRect: () => DOMRect;
}

@Component({
  selector: 'docs-popper-virtual-element-demo',
  imports: [MuiPaper, MuiPopper, MuiTypography],
  template: `
    <mui-typography (mouseup)="select()">
      {{
        t({
          en: 'Select a piece of this text: the popper follows the selection, which is not an element but a virtual anchor.',
          ru: 'Выделите часть этого текста: поппер встанет у выделения — это не элемент, а виртуальный якорь.',
        })
      }}
    </mui-typography>
    <mui-popper [open]="open()" [anchorEl]="anchor()" placement="bottom-start">
      <mui-paper [sx]="{ p: 1, mt: 0.5 }">
        {{ t({ en: 'Selected', ru: 'Выделено' }) }}
      </mui-paper>
    </mui-popper>
  `,
  styles: `
    :host {
      display: block;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopperVirtualElementDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly anchor = signal<VirtualElement | null>(null);

  protected select(): void {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
      this.open.set(false);
      return;
    }
    const range = selection.getRangeAt(0);
    this.anchor.set({ getBoundingClientRect: () => range.getBoundingClientRect() });
    this.open.set(true);
  }
}

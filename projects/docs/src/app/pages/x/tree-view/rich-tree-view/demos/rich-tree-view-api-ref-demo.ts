import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiRichTreeView, injectTreeViewApiRef } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-api-ref-demo',
  imports: [MuiButton, MuiRichTreeView],
  template: `
    <div class="controls">
      <mui-button variant="outlined" [disabled]="!tree.ready()" (click)="open()">{{
        labels.open
      }}</mui-button>
      <mui-button variant="outlined" [disabled]="!tree.ready()" (click)="focus()">{{
        labels.focus
      }}</mui-button>
    </div>
    <mui-rich-tree-view [items]="items" [apiRef]="tree.apiRef" />
  `,
  styles: `
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
      margin-bottom: 12px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTreeViewApiRefDemo {
  protected readonly items = FILES;
  protected readonly labels = {
    open: t({ en: 'Open "Pictures"', ru: 'Открыть «Картинки»' }),
    focus: t({ en: 'Focus "Notes"', ru: 'Фокус на «Заметки»' }),
  };
  protected readonly tree = injectTreeViewApiRef();

  protected open(): void {
    this.tree.apiRef.current?.setItemExpansion?.({ itemId: 'pics', shouldBeExpanded: true });
  }

  protected focus(): void {
    this.tree.apiRef.current?.focusItem?.(null, 'notes');
  }
}

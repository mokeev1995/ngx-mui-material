import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-expansion-demo',
  imports: [MuiButton, MuiRichTreeView],
  template: `
    <div class="controls">
      <mui-button variant="outlined" (click)="expanded.set(['docs', 'pics'])">{{
        labels.open
      }}</mui-button>
      <mui-button variant="outlined" (click)="expanded.set([])">{{ labels.close }}</mui-button>
      <span>{{ labels.last }}: {{ last() ?? '—' }}</span>
    </div>
    <mui-rich-tree-view
      [items]="items"
      [(expandedItems)]="expanded"
      (itemExpansionToggle)="last.set($event)"
    />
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
export class RichTreeViewExpansionDemo {
  protected readonly items = FILES;
  protected readonly labels = {
    open: t({ en: 'Expand all', ru: 'Раскрыть всё' }),
    close: t({ en: 'Collapse all', ru: 'Свернуть всё' }),
    last: t({ en: 'Last toggled', ru: 'Последний переключённый' }),
  };
  protected readonly expanded = signal<string[]>(['docs']);
  protected readonly last = signal<string | null>(null);
}

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-label-editing-demo',
  imports: [MuiRichTreeView],
  template: `
    <p>{{ labels.hint }}</p>
    <mui-rich-tree-view
      [items]="items"
      [isItemEditable]="true"
      [(expandedItems)]="expanded"
      (itemLabelChange)="changes.update((list) => [...list, $event])"
    />
    <p>{{ lastLabel() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTreeViewLabelEditingDemo {
  protected readonly items = FILES;
  protected readonly labels = {
    hint: t({
      en: 'Select an item and press Enter or double-click it to rename; Enter saves, Escape cancels.',
      ru: 'Выберите элемент и нажмите Enter или дважды щёлкните по нему, чтобы переименовать; Enter сохраняет, Escape отменяет.',
    }),
  };
  protected readonly expanded = signal<string[]>(['docs']);
  protected readonly changes = signal<{ itemId: string; label: string }[]>([]);
  protected readonly lastLabel = computed(() => this.changes().at(-1)?.label ?? '—');
}

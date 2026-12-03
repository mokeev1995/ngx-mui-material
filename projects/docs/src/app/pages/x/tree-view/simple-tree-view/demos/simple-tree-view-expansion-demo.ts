import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiSimpleTreeView, MuiTreeItem } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-simple-tree-view-expansion-demo',
  imports: [MuiButton, MuiSimpleTreeView, MuiTreeItem],
  template: `
    <div class="controls">
      <mui-button variant="outlined" (click)="expanded.set(['docs', 'pics'])">{{
        labels.open
      }}</mui-button>
      <mui-button variant="outlined" (click)="expanded.set([])">{{ labels.close }}</mui-button>
      <mui-button variant="outlined" (click)="toggleTrigger()"
        >{{ labels.trigger }}: {{ trigger() }}</mui-button
      >
    </div>
    <mui-simple-tree-view [(expandedItems)]="expanded" [expansionTrigger]="trigger()">
      <mui-tree-item itemId="docs" [label]="l.docs">
        <mui-tree-item itemId="cv" [label]="l.cv" />
        <mui-tree-item itemId="letters" [label]="l.letters" />
      </mui-tree-item>
      <mui-tree-item itemId="pics" [label]="l.pics">
        <mui-tree-item itemId="holiday" [label]="l.holiday" />
        <mui-tree-item itemId="family" [label]="l.family" />
      </mui-tree-item>
      <mui-tree-item itemId="notes" [label]="l.notes" />
    </mui-simple-tree-view>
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
export class SimpleTreeViewExpansionDemo {
  protected readonly l = {
    docs: t({ en: 'Documents', ru: 'Документы' }),
    cv: t({ en: 'CV', ru: 'Резюме' }),
    letters: t({ en: 'Letters', ru: 'Письма' }),
    pics: t({ en: 'Pictures', ru: 'Картинки' }),
    holiday: t({ en: 'Holiday', ru: 'Отпуск' }),
    family: t({ en: 'Family', ru: 'Семья' }),
    notes: t({ en: 'Notes', ru: 'Заметки' }),
  };
  protected readonly labels = {
    open: t({ en: 'Expand all', ru: 'Раскрыть всё' }),
    close: t({ en: 'Collapse all', ru: 'Свернуть всё' }),
    trigger: t({ en: 'Expansion trigger', ru: 'Чем раскрывать' }),
  };
  protected readonly expanded = signal<string[]>(['docs']);
  protected readonly trigger = signal<'content' | 'iconContainer'>('content');

  protected toggleTrigger(): void {
    this.trigger.update((value) => (value === 'content' ? 'iconContainer' : 'content'));
  }
}

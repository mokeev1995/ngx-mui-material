import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiSimpleTreeView, MuiTreeItem } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-simple-tree-view-selection-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiSimpleTreeView, MuiTreeItem],
  template: `
    <div class="controls">
      <mui-form-control-label [label]="labels.multi"
        ><mui-switch [(checked)]="multi"
      /></mui-form-control-label>
      <mui-form-control-label [label]="labels.checkbox"
        ><mui-switch [(checked)]="checkbox"
      /></mui-form-control-label>
    </div>
    <mui-simple-tree-view
      [multiSelect]="multi()"
      [checkboxSelection]="checkbox()"
      [(selectedItems)]="selected"
    >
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
export class SimpleTreeViewSelectionDemo {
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
    multi: t({ en: 'Multiple selection', ru: 'Выбор нескольких' }),
    checkbox: t({ en: 'Checkboxes', ru: 'Флажки' }),
  };
  protected readonly multi = signal(true);
  protected readonly checkbox = signal(true);
  protected readonly selected = signal<readonly string[]>([]);
}

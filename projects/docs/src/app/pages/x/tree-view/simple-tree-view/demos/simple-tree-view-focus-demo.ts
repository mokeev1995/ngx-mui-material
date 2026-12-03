import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiSimpleTreeView, MuiTreeItem } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-simple-tree-view-focus-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiSimpleTreeView, MuiTreeItem],
  template: `
    <div class="controls">
      <mui-form-control-label [label]="labels.focusable"
        ><mui-switch [(checked)]="focusable"
      /></mui-form-control-label>
      <span>{{ labels.focused }}: {{ focused() ?? '—' }}</span>
    </div>
    <mui-simple-tree-view [disabledItemsFocusable]="focusable()" (itemFocus)="focused.set($event)">
      <mui-tree-item itemId="docs" [label]="l.docs">
        <mui-tree-item itemId="cv" [label]="l.cv" />
        <mui-tree-item itemId="letters" [label]="l.letters" [disabled]="true" />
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
export class SimpleTreeViewFocusDemo {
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
    focusable: t({ en: 'Disabled items can take focus', ru: 'Фокус на отключённых' }),
    focused: t({ en: 'Focused item', ru: 'Элемент в фокусе' }),
  };
  protected readonly focusable = signal(false);
  protected readonly focused = signal<string | null>(null);
}

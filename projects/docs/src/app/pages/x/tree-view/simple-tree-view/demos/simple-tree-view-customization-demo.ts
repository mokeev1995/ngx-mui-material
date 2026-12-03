import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSimpleTreeView, MuiTreeItem } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-simple-tree-view-customization-demo',
  imports: [MuiSimpleTreeView, MuiTreeItem],
  template: `
    <mui-simple-tree-view
      [itemChildrenIndentation]="32"
      [sx]="{ '& .MuiTreeItem-label': { fontWeight: 500 }, maxWidth: 320 }"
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
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleTreeViewCustomizationDemo {
  protected readonly l = {
    docs: t({ en: 'Documents', ru: 'Документы' }),
    cv: t({ en: 'CV', ru: 'Резюме' }),
    letters: t({ en: 'Letters', ru: 'Письма' }),
    pics: t({ en: 'Pictures', ru: 'Картинки' }),
    holiday: t({ en: 'Holiday', ru: 'Отпуск' }),
    family: t({ en: 'Family', ru: 'Семья' }),
    notes: t({ en: 'Notes', ru: 'Заметки' }),
  };
}

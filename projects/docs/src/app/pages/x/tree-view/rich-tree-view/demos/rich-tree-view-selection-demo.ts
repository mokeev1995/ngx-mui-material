import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-selection-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiRichTreeView],
  template: `
    <div class="controls">
      <mui-form-control-label [label]="labels.propagate"
        ><mui-switch [(checked)]="propagate"
      /></mui-form-control-label>
      <span>{{ selected().join(', ') || '—' }}</span>
    </div>
    <mui-rich-tree-view
      [items]="items"
      [multiSelect]="true"
      [checkboxSelection]="true"
      [selectionPropagation]="{ parents: propagate(), descendants: propagate() }"
      [(selectedItems)]="selected"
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
export class RichTreeViewSelectionDemo {
  protected readonly items = FILES;
  protected readonly labels = {
    propagate: t({
      en: 'Selection spreads to parents and children',
      ru: 'Выбор переходит на родителей и детей',
    }),
  };
  protected readonly propagate = signal(true);
  protected readonly selected = signal<readonly string[]>(['cv']);
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { t } from '../../../../../i18n/i18n';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-focus-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiRichTreeView],
  template: `
    <div class="controls">
      <mui-form-control-label [label]="labels.focusable"
        ><mui-switch [(checked)]="focusable"
      /></mui-form-control-label>
      <span>{{ labels.focused }}: {{ focused() ?? '—' }}</span>
    </div>
    <mui-rich-tree-view
      [items]="items"
      [isItemDisabled]="isDisabled"
      [disabledItemsFocusable]="focusable()"
      (itemFocus)="focused.set($event)"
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
export class RichTreeViewFocusDemo {
  protected readonly items = FILES;
  protected readonly labels = {
    focusable: t({ en: 'Disabled items can take focus', ru: 'Фокус на отключённых' }),
    focused: t({ en: 'Focused item', ru: 'Элемент в фокусе' }),
  };
  protected readonly focusable = signal(false);
  protected readonly focused = signal<string | null>(null);
  protected readonly isDisabled = (item: object) => (item as { id: string }).id === 'letters';
}

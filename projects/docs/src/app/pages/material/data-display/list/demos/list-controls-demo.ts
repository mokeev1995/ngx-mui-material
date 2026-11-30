import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiCheckbox,
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-controls-demo',
  imports: [MuiCheckbox, MuiList, MuiListItem, MuiListItemButton, MuiListItemText],
  template: `
    <mui-list>
      @for (item of items; track item) {
        <mui-list-item [disablePadding]="true">
          <ng-template #secondaryAction>
            <mui-checkbox
              [aria-label]="t({ en: 'Item ' + item, ru: 'Пункт ' + item })"
              [checked]="checked().includes(item)"
              (checkedChange)="toggle(item)"
            />
          </ng-template>
          <mui-list-item-button (click)="toggle(item)" [dense]="true">
            <mui-list-item-text [primary]="t({ en: 'Item ' + item, ru: 'Пункт ' + item })" />
          </mui-list-item-button>
        </mui-list-item>
      }
    </mui-list>
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListControlsDemo {
  protected readonly t = t;
  protected readonly items = [1, 2, 3];
  protected readonly checked = signal([1]);

  protected toggle(item: number): void {
    this.checked.update((all) =>
      all.includes(item) ? all.filter((i) => i !== item) : [...all, item],
    );
  }
}

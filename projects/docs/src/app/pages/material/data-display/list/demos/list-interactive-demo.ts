import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControlLabel,
  MuiIconButton,
  MuiList,
  MuiListItem,
  MuiListItemText,
  MuiSwitch,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-interactive-demo',
  imports: [MuiFormControlLabel, MuiIconButton, MuiList, MuiListItem, MuiListItemText, MuiSwitch],
  template: `
    <mui-form-control-label [label]="t({ en: 'Dense', ru: 'Плотный' })">
      <mui-switch [(checked)]="dense" />
    </mui-form-control-label>
    <mui-form-control-label [label]="t({ en: 'Secondary text', ru: 'Вторичный текст' })">
      <mui-switch [(checked)]="secondary" />
    </mui-form-control-label>
    <mui-list [dense]="dense()">
      @for (item of items(); track item) {
        <mui-list-item>
          <mui-list-item-text
            [primary]="item"
            [secondary]="
              secondary() ? t({ en: 'Secondary text', ru: 'Вторичный текст' }) : undefined
            "
          />
          <mui-icon-button
            size="small"
            [aria-label]="t({ en: 'Delete', ru: 'Удалить' })"
            (click)="remove(item)"
            >✕</mui-icon-button
          >
        </mui-list-item>
      }
    </mui-list>
  `,
  host: { style: 'display: block; max-width: 360px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListInteractiveDemo {
  protected readonly t = t;
  protected readonly dense = signal(false);
  protected readonly secondary = signal(false);
  protected readonly items = signal([
    t({ en: 'Single-line item', ru: 'Элемент в одну строку' }),
    t({ en: 'Another item', ru: 'Ещё элемент' }),
    t({ en: 'Third item', ru: 'Третий элемент' }),
  ]);

  protected remove(item: string): void {
    this.items.update((list) => list.filter((entry) => entry !== item));
  }
}

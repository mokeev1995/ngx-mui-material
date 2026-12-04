import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiList,
  MuiListItem,
  MuiListItemText,
  MuiListSubheader,
  MuiSwitch,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-switch-demo',
  imports: [MuiList, MuiListItem, MuiListItemText, MuiListSubheader, MuiSwitch],
  template: `
    <mui-list [sx]="{ bgcolor: 'background.paper' }">
      <mui-list-subheader>{{ t({ en: 'Settings', ru: 'Настройки' }) }}</mui-list-subheader>
      @for (item of items; track item.key.en) {
        <mui-list-item>
          <ng-template #secondaryAction>
            <mui-switch
              [aria-label]="t(item.key)"
              [checked]="on().includes(item.key.en)"
              (checkedChange)="toggle(item.key.en)"
            />
          </ng-template>
          <mui-list-item-text [primary]="t(item.key)" />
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
export class ListSwitchDemo {
  protected readonly t = t;
  protected readonly items = [
    { key: { en: 'Wi-Fi', ru: 'Wi-Fi' } },
    { key: { en: 'Bluetooth', ru: 'Bluetooth' } },
  ];
  protected readonly on = signal<string[]>(['Wi-Fi']);

  protected toggle(key: string): void {
    this.on.update((all) => (all.includes(key) ? all.filter((k) => k !== key) : [...all, key]));
  }
}

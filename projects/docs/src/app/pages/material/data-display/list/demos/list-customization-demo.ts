import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-customization-demo',
  imports: [MuiList, MuiListItem, MuiListItemButton, MuiListItemText],
  template: `
    <mui-list
      [sx]="{
        bgcolor: 'background.paper',
        '& .MuiListItemButton-root': { borderRadius: 2, mx: 1 },
        '& .MuiListItemButton-root.Mui-selected': {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        },
        '& .MuiListItemButton-root.Mui-selected:hover': { bgcolor: 'primary.dark' },
      }"
    >
      @for (item of items; track item) {
        <mui-list-item [disablePadding]="true">
          <mui-list-item-button [selected]="item === 1">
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
export class ListCustomizationDemo {
  protected readonly t = t;
  protected readonly items = [1, 2, 3];
}

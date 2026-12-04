import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAvatar,
  MuiList,
  MuiListItem,
  MuiListItemAvatar,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-align-items-demo',
  imports: [MuiAvatar, MuiList, MuiListItem, MuiListItemAvatar, MuiListItemText],
  template: `
    <mui-list [sx]="{ bgcolor: 'background.paper' }">
      <mui-list-item alignItems="flex-start">
        <mui-list-item-avatar><mui-avatar alt="Ann Lee" /></mui-list-item-avatar>
        <mui-list-item-text
          [primary]="t({ en: 'Brunch this weekend?', ru: 'Позавтракаем в выходные?' })"
          [secondary]="
            t({
              en: 'I will be in your neighborhood doing errands this weekend. Do not forget to call me.',
              ru: 'В выходные я буду в вашем районе по делам. Не забудьте мне позвонить.',
            })
          "
        />
      </mui-list-item>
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
export class ListAlignItemsDemo {
  protected readonly t = t;
}

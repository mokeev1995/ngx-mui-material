import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDivider, MuiList, MuiListItem, MuiListItemText } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-dividers-demo',
  imports: [MuiDivider, MuiList, MuiListItem, MuiListItemText],
  template: `
    <mui-list [sx]="{ bgcolor: 'background.paper' }">
      <mui-list-item [divider]="true">
        <mui-list-item-text [primary]="t({ en: 'Inbox', ru: 'Входящие' })" />
      </mui-list-item>
      <mui-list-item>
        <mui-list-item-text [primary]="t({ en: 'Drafts', ru: 'Черновики' })" />
      </mui-list-item>
      <mui-list-item [disablePadding]="true">
        <mui-divider component="div" variant="inset" [sx]="{ width: '100%' }" />
      </mui-list-item>
      <mui-list-item>
        <mui-list-item-text
          [primary]="t({ en: 'Sent', ru: 'Отправленные' })"
          [secondary]="t({ en: 'Inset divider above', ru: 'Выше — смещённый разделитель' })"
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
export class ListDividersDemo {
  protected readonly t = t;
}

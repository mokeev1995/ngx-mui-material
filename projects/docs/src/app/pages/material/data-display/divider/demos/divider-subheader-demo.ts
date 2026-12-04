import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiDivider,
  MuiList,
  MuiListItem,
  MuiListItemText,
  MuiListSubheader,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-divider-subheader-demo',
  imports: [MuiDivider, MuiList, MuiListItem, MuiListItemText, MuiListSubheader],
  template: `
    <mui-list [sx]="{ bgcolor: 'background.paper' }">
      <mui-list-item
        ><mui-list-item-text [primary]="t({ en: 'Inbox', ru: 'Входящие' })"
      /></mui-list-item>
      <mui-list-item [disablePadding]="true">
        <mui-divider component="div" [sx]="{ width: '100%' }" />
      </mui-list-item>
      <mui-list-subheader [inset]="true">{{
        t({ en: 'Folders', ru: 'Папки' })
      }}</mui-list-subheader>
      <mui-list-item
        ><mui-list-item-text [primary]="t({ en: 'Work', ru: 'Работа' })"
      /></mui-list-item>
      <mui-list-item [disablePadding]="true">
        <mui-divider variant="inset" component="div" [sx]="{ width: '100%' }" />
      </mui-list-item>
      <mui-list-item
        ><mui-list-item-text [primary]="t({ en: 'Travel', ru: 'Поездки' })"
      /></mui-list-item>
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
export class DividerSubheaderDemo {
  protected readonly t = t;
}

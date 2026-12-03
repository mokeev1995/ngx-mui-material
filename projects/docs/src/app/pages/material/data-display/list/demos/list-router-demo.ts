import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { MuiRouterLink, MuiRouterLinkActive } from 'ngx-mui-material/router';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-router-demo',
  imports: [
    MuiList,
    MuiListItem,
    MuiListItemButton,
    MuiListItemText,
    MuiRouterLink,
    MuiRouterLinkActive,
  ],
  template: `
    <mui-list [aria-label]="t({ en: 'Guides', ru: 'Гайды' })">
      <mui-list-item [disablePadding]="true"
        ><mui-list-item-button muiRouterLink="/integration/forms" muiRouterLinkActive="selected">
          <mui-list-item-text [primary]="t({ en: 'Forms', ru: 'Формы' })" /> </mui-list-item-button
      ></mui-list-item>
      <mui-list-item [disablePadding]="true"
        ><mui-list-item-button muiRouterLink="/integration/testing" muiRouterLinkActive="selected">
          <mui-list-item-text
            [primary]="t({ en: 'Testing', ru: 'Тестирование' })"
          /> </mui-list-item-button
      ></mui-list-item>
    </mui-list>
  `,
  styles: `
    :host {
      display: block;
      max-width: 320px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListRouterDemo {
  protected readonly t = t;
}

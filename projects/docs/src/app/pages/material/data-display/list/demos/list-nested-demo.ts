import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';
import {
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemIcon,
  MuiListItemText,
  MuiListSubheader,
} from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-nested-demo',
  imports: [
    MuiList,
    MuiListItem,
    MuiListItemButton,
    MuiListItemIcon,
    MuiListItemText,
    MuiListSubheader,
    ReactComponentHost,
  ],
  template: `
    <mui-list>
      <mui-list-subheader>{{
        t({ en: 'Nested list', ru: 'Вложенный список' })
      }}</mui-list-subheader>
      <mui-list-item [disablePadding]="true" [sx]="{ display: 'block' }">
        <mui-list-item-button (click)="open.set(!open())">
          <mui-list-item-text [primary]="t({ en: 'Inbox', ru: 'Входящие' })" />
          <react-component [component]="open() ? ExpandLess : ExpandMore" />
        </mui-list-item-button>
        @if (open()) {
          <mui-list component="div" [disablePadding]="true">
            <mui-list-item-button [sx]="{ pl: 4 }">
              <mui-list-item-icon><react-component [component]="StarBorder" /></mui-list-item-icon>
              <mui-list-item-text [primary]="t({ en: 'Starred', ru: 'Избранное' })" />
            </mui-list-item-button>
          </mui-list>
        }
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
export class ListNestedDemo {
  protected readonly t = t;
  protected readonly open = signal(true);
  protected readonly ExpandLess = ExpandLess;
  protected readonly ExpandMore = ExpandMore;
  protected readonly StarBorder = StarBorder;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiList, MuiListItem, MuiListItemText, MuiListSubheader } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-sticky-demo',
  imports: [MuiList, MuiListItem, MuiListItemText, MuiListSubheader],
  template: `
    <mui-list
      [tabindex]="0"
      [sx]="{ bgcolor: 'background.paper', position: 'relative', overflow: 'auto', maxHeight: 240 }"
    >
      @for (section of sections; track section) {
        <mui-list-subheader>{{
          t({ en: 'Section ' + section, ru: 'Раздел ' + section })
        }}</mui-list-subheader>
        @for (item of items; track item) {
          <mui-list-item>
            <mui-list-item-text [primary]="t({ en: 'Item ' + item, ru: 'Пункт ' + item })" />
          </mui-list-item>
        }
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
export class ListStickyDemo {
  protected readonly t = t;
  protected readonly sections = [1, 2, 3];
  protected readonly items = [1, 2, 3];
}

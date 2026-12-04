import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiList, MuiListItem, MuiListItemText } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-list-gutters-demo',
  imports: [MuiList, MuiListItem, MuiListItemText],
  template: `
    <mui-list [sx]="{ bgcolor: 'background.paper', mb: 2 }">
      <mui-list-item>
        <mui-list-item-text [primary]="t({ en: 'With gutters', ru: 'С отступами' })" />
      </mui-list-item>
    </mui-list>
    <mui-list [sx]="{ bgcolor: 'background.paper' }">
      <mui-list-item [disableGutters]="true">
        <mui-list-item-text [primary]="t({ en: 'Without gutters', ru: 'Без отступов' })" />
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
export class ListGuttersDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-link-demo',
  imports: [MuiChip],
  template: `
    <mui-chip
      [label]="t({ en: 'Clickable link', ru: 'Ссылка' })"
      component="a"
      href="https://mui.com/material-ui/react-chip/"
      [clickable]="true"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipLinkDemo {
  protected readonly t = t;
}

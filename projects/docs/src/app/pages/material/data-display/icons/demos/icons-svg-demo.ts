import { ChangeDetectionStrategy, Component } from '@angular/core';
import HomeIcon from '@mui/icons-material/Home';
import DeleteIcon from '@mui/icons-material/Delete';
import AlarmIcon from '@mui/icons-material/Alarm';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-icons-svg-demo',
  imports: [ReactComponentHost],
  template: `
    <react-component [component]="HomeIcon" />
    <react-component [component]="DeleteIcon" />
    <react-component [component]="AlarmIcon" />
    <react-component [component]="ShoppingCartIcon" />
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
export class IconsSvgDemo {
  protected readonly t = t;
  protected readonly HomeIcon = HomeIcon;
  protected readonly DeleteIcon = DeleteIcon;
  protected readonly AlarmIcon = AlarmIcon;
  protected readonly ShoppingCartIcon = ShoppingCartIcon;
}

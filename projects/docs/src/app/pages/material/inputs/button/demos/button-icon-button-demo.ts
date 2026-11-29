import { ChangeDetectionStrategy, Component } from '@angular/core';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AlarmIcon from '@mui/icons-material/Alarm';
import DeleteIcon from '@mui/icons-material/Delete';
import { MuiIconButton } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-icon-button-demo',
  imports: [MuiIconButton, ReactComponentHost],
  template: `
    <mui-icon-button [aria-label]="t({ en: 'Delete', ru: 'Удалить' })">
      <react-component [component]="DeleteIcon" />
    </mui-icon-button>
    <mui-icon-button
      color="primary"
      [aria-label]="t({ en: 'Add an alarm', ru: 'Добавить будильник' })"
    >
      <react-component [component]="AlarmIcon" />
    </mui-icon-button>
    <mui-icon-button
      color="secondary"
      size="small"
      [aria-label]="t({ en: 'Add to cart', ru: 'В корзину' })"
    >
      <react-component [component]="AddShoppingCartIcon" [props]="{ fontSize: 'inherit' }" />
    </mui-icon-button>
    <mui-icon-button [disabled]="true" [aria-label]="t({ en: 'Disabled', ru: 'Недоступна' })">
      <react-component [component]="DeleteIcon" />
    </mui-icon-button>
    <mui-icon-button [loading]="true" [aria-label]="t({ en: 'Saving', ru: 'Сохранение' })">
      <react-component [component]="AlarmIcon" />
    </mui-icon-button>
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
export class ButtonIconButtonDemo {
  protected readonly t = t;
  protected readonly DeleteIcon = DeleteIcon;
  protected readonly AlarmIcon = AlarmIcon;
  protected readonly AddShoppingCartIcon = AddShoppingCartIcon;
}

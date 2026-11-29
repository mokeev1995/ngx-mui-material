import { ChangeDetectionStrategy, Component } from '@angular/core';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import NavigationIcon from '@mui/icons-material/Navigation';
import { MuiFab } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-floating-action-button-basic-demo',
  imports: [MuiFab, ReactComponentHost],
  template: `
    <mui-fab color="primary" [aria-label]="t({ en: 'Add', ru: 'Добавить' })">
      <react-component [component]="AddIcon" />
    </mui-fab>
    <mui-fab color="secondary" [aria-label]="t({ en: 'Edit', ru: 'Изменить' })">
      <react-component [component]="EditIcon" />
    </mui-fab>
    <mui-fab variant="extended">
      <react-component [component]="NavigationIcon" [props]="{ sx: { mr: 1 } }" />
      {{ t({ en: 'Navigate', ru: 'Маршрут' }) }}
    </mui-fab>
    <mui-fab [disabled]="true" [aria-label]="t({ en: 'Like', ru: 'Нравится' })">
      <react-component [component]="FavoriteIcon" />
    </mui-fab>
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
export class FloatingActionButtonBasicDemo {
  protected readonly t = t;
  protected readonly AddIcon = AddIcon;
  protected readonly EditIcon = EditIcon;
  protected readonly FavoriteIcon = FavoriteIcon;
  protected readonly NavigationIcon = NavigationIcon;
}

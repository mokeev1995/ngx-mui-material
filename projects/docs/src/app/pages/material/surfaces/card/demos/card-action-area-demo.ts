import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiCard,
  MuiCardActionArea,
  MuiCardContent,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-action-area-demo',
  imports: [MuiCard, MuiCardActionArea, MuiCardContent, MuiTypography],
  template: `
    <mui-card [sx]="{ maxWidth: 345 }">
      <mui-card-action-area (click)="clicks.set(clicks() + 1)">
        <mui-card-content>
          <mui-typography variant="h5" component="div">{{
            t({ en: 'Clickable card', ru: 'Карточка-кнопка' })
          }}</mui-typography>
          <mui-typography variant="body2" color="text.secondary">
            {{
              t({ en: 'The whole area is a button. Clicks:', ru: 'Вся область — кнопка. Нажатий:' })
            }}
            {{ clicks() }}
          </mui-typography>
        </mui-card-content>
      </mui-card-action-area>
    </mui-card>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardActionAreaDemo {
  protected readonly t = t;
  protected readonly clicks = signal(0);
}

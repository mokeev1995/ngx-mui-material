import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiCard,
  MuiCardContent,
  MuiCardActions,
  MuiTypography,
  MuiButton,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-basic-demo',
  imports: [MuiCard, MuiCardContent, MuiCardActions, MuiTypography, MuiButton],
  template: `
    <mui-card [sx]="{ maxWidth: 345 }">
      <mui-card-content>
        <mui-typography variant="h5" component="div">Lizard</mui-typography>
        <mui-typography variant="body2" color="text.secondary">
          {{
            t({
              en: 'Lizards are a widespread group of squamate reptiles.',
              ru: 'Ящерицы — широко распространённая группа чешуйчатых рептилий.',
            })
          }}
        </mui-typography>
      </mui-card-content>
      <mui-card-actions>
        <mui-button size="small">{{ t({ en: 'Share', ru: 'Поделиться' }) }}</mui-button>
        <mui-button size="small">{{ t({ en: 'Learn more', ru: 'Подробнее' }) }}</mui-button>
      </mui-card-actions>
    </mui-card>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardBasicDemo {
  protected readonly t = t;
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCard, MuiCardContent, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-outlined-demo',
  imports: [MuiCard, MuiCardContent, MuiTypography],
  template: `
    <mui-card variant="outlined" [sx]="{ maxWidth: 345 }">
      <mui-card-content>
        <mui-typography variant="h5" component="div">{{
          t({ en: 'Outlined card', ru: 'Карточка с рамкой' })
        }}</mui-typography>
        <mui-typography variant="body2" color="text.secondary">
          {{
            t({
              en: 'The outlined variant has a border instead of a shadow.',
              ru: 'У варианта outlined вместо тени рамка.',
            })
          }}
        </mui-typography>
      </mui-card-content>
    </mui-card>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardOutlinedDemo {
  protected readonly t = t;
}

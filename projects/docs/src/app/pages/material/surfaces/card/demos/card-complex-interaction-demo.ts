import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiCard,
  MuiCardActions,
  MuiCardContent,
  MuiCardHeader,
  MuiCollapse,
  MuiIconButton,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-complex-interaction-demo',
  imports: [
    MuiCard,
    MuiCardActions,
    MuiCardContent,
    MuiCardHeader,
    MuiCollapse,
    MuiIconButton,
    MuiTypography,
  ],
  template: `
    <mui-card [sx]="{ maxWidth: 360 }">
      <mui-card-header
        [title]="t({ en: 'Paella', ru: 'Паэлья' })"
        [subheader]="t({ en: 'September 14', ru: '14 сентября' })"
      />
      <mui-card-content>
        <mui-typography variant="body2" color="text.secondary">{{
          t({ en: 'A dish for a party of guests.', ru: 'Блюдо для большой компании.' })
        }}</mui-typography>
      </mui-card-content>
      <mui-card-actions>
        <mui-icon-button
          [aria-expanded]="expanded()"
          [aria-label]="t({ en: 'show more', ru: 'показать больше' })"
          (click)="expanded.set(!expanded())"
          >{{ expanded() ? '▴' : '▾' }}</mui-icon-button
        >
      </mui-card-actions>
      <mui-collapse [in]="expanded()" [timeout]="'auto'" [unmountOnExit]="true">
        <mui-card-content>
          <mui-typography variant="body2">{{
            t({
              en: 'Heat the oil, add the rice and the stock, and cook for twenty minutes.',
              ru: 'Разогрейте масло, добавьте рис и бульон и готовьте двадцать минут.',
            })
          }}</mui-typography>
        </mui-card-content>
      </mui-collapse>
    </mui-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComplexInteractionDemo {
  protected readonly t = t;
  protected readonly expanded = signal(false);
}

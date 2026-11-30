import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiCard,
  MuiCardHeader,
  MuiCardContent,
  MuiAvatar,
  MuiTypography,
} from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-header-demo',
  imports: [ReactSlot, MuiCard, MuiCardHeader, MuiCardContent, MuiAvatar, MuiTypography],
  template: `
    <mui-card [sx]="{ maxWidth: 345 }">
      <mui-card-header
        [title]="t({ en: 'Shrimp and chorizo paella', ru: 'Паэлья с креветками' })"
        subheader="September 14, 2016"
      >
        <ng-template reactSlot="avatar"><mui-avatar>R</mui-avatar></ng-template>
      </mui-card-header>
      <mui-card-content>
        <mui-typography variant="body2" color="text.secondary">
          {{
            t({
              en: 'The header takes an avatar, an action, a title and a subheader.',
              ru: 'В заголовок можно положить аватар, действие, название и подзаголовок.',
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
export class CardHeaderDemo {
  protected readonly t = t;
}

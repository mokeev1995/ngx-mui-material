import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiBox,
  MuiCard,
  MuiCardContent,
  MuiCardMedia,
  MuiIconButton,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-ui-controls-demo',
  imports: [MuiBox, MuiCard, MuiCardContent, MuiCardMedia, MuiIconButton, MuiTypography],
  template: `
    <mui-card [sx]="{ display: 'flex', maxWidth: 420 }">
      <mui-box [sx]="{ display: 'flex', flexDirection: 'column', flex: 1 }">
        <mui-card-content>
          <mui-typography component="div" variant="h5">{{
            t({ en: 'Live From Space', ru: 'Прямой эфир из космоса' })
          }}</mui-typography>
          <mui-typography variant="subtitle1" color="text.secondary" component="div">{{
            t({ en: 'Artist', ru: 'Исполнитель' })
          }}</mui-typography>
        </mui-card-content>
        <mui-box [sx]="{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }">
          <mui-icon-button [aria-label]="t({ en: 'previous', ru: 'назад' })">⏮</mui-icon-button>
          <mui-icon-button [aria-label]="t({ en: 'play/pause', ru: 'пуск/пауза' })"
            >▶</mui-icon-button
          >
          <mui-icon-button [aria-label]="t({ en: 'next', ru: 'вперёд' })">⏭</mui-icon-button>
        </mui-box>
      </mui-box>
      <mui-card-media [sx]="{ width: 120, bgcolor: 'secondary.light' }" title="cover" />
    </mui-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardUiControlsDemo {
  protected readonly t = t;
}

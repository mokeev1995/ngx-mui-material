import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCard, MuiCardMedia, MuiCardContent, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-card-media-demo',
  imports: [MuiCard, MuiCardMedia, MuiCardContent, MuiTypography],
  template: `
    <mui-card [sx]="{ maxWidth: 345 }">
      <mui-card-media [sx]="{ height: 140, bgcolor: 'primary.light' }" title="placeholder" />
      <mui-card-content>
        <mui-typography variant="h5" component="div">{{
          t({ en: 'Media', ru: 'Медиа' })
        }}</mui-typography>
        <mui-typography variant="body2" color="text.secondary">
          {{
            t({
              en: 'CardMedia shows an image (the image prop) or any element (component).',
              ru: 'CardMedia показывает изображение (проп image) или любой элемент (component).',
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
export class CardMediaDemo {
  protected readonly t = t;
}

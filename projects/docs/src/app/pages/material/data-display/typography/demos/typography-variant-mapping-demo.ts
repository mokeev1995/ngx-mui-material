import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-typography-variant-mapping-demo',
  imports: [MuiTypography],
  template: `
    <mui-typography variant="subtitle1" [variantMapping]="{ subtitle1: 'h2', body1: 'div' }">{{
      t({ en: 'subtitle1 rendered as an h2', ru: 'subtitle1 отрисован как h2' })
    }}</mui-typography>
    <mui-typography variant="body1" [variantMapping]="{ body1: 'div' }">{{
      t({ en: 'body1 rendered as a div', ru: 'body1 отрисован как div' })
    }}</mui-typography>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypographyVariantMappingDemo {
  protected readonly t = t;
}

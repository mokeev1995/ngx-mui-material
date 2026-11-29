import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-typography-types-demo',
  imports: [MuiTypography],
  template: `
    @for (variant of variants; track variant) {
      <mui-typography [variant]="variant" [gutterBottom]="true"
        >{{ variant }}:
        {{ t({ en: 'The quick brown fox', ru: 'Съешь ещё этих мягких булок' }) }}</mui-typography
      >
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypographyTypesDemo {
  protected readonly t = t;
  protected readonly variants = [
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'subtitle1',
    'subtitle2',
    'body1',
    'body2',
    'button',
    'caption',
    'overline',
  ] as const;
}

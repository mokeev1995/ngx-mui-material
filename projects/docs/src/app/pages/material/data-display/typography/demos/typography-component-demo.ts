import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-typography-component-demo',
  imports: [MuiTypography],
  template: `
    <mui-typography variant="h5" component="h2">{{
      t({ en: 'Looks like h5, is an h2', ru: 'Выглядит как h5, на деле h2' })
    }}</mui-typography>
    <mui-typography variant="body1" component="span">{{
      t({ en: 'A span styled as body1', ru: 'Span со стилем body1' })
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
export class TypographyComponentDemo {
  protected readonly t = t;
}

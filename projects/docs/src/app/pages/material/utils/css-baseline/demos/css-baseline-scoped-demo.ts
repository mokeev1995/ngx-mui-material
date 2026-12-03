import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiScopedCssBaseline, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-css-baseline-scoped-demo',
  imports: [MuiScopedCssBaseline, MuiTypography],
  template: `
    <mui-scoped-css-baseline>
      <mui-typography variant="h6">{{
        t({ en: 'Scoped baseline', ru: 'Базовые стили в области' })
      }}</mui-typography>
      <p>
        {{
          t({
            en: 'The reset and the theme typography apply to this block only.',
            ru: 'Сброс и типографика темы действуют только в этом блоке.',
          })
        }}
      </p>
    </mui-scoped-css-baseline>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CssBaselineScopedDemo {
  protected readonly t = t;
}

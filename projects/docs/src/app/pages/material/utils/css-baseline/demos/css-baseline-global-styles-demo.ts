import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGlobalStyles } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-css-baseline-global-styles-demo',
  imports: [MuiGlobalStyles],
  template: `
    <mui-global-styles
      [styles]="{ '.docs-global-styles-target': { color: 'darkorange', fontWeight: 700 } }"
    />
    <p class="docs-global-styles-target">
      {{
        t({
          en: 'This paragraph is styled by a global rule added with mui-global-styles.',
          ru: 'Этот абзац оформлен глобальным правилом, добавленным через mui-global-styles.',
        })
      }}
    </p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CssBaselineGlobalStylesDemo {
  protected readonly t = t;
}

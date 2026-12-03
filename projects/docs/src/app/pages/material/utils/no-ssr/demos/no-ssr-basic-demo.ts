import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiNoSsr } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-no-ssr-basic-demo',
  imports: [MuiNoSsr],
  template: `
    <mui-no-ssr>
      <p>
        {{ t({ en: 'Rendered only in the browser: ', ru: 'Рисуется только в браузере: ' }) }}
        <b>{{ width }}px</b>
      </p>
    </mui-no-ssr>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoSsrBasicDemo {
  protected readonly t = t;
  protected readonly width = typeof window === 'undefined' ? 0 : window.innerWidth;
}

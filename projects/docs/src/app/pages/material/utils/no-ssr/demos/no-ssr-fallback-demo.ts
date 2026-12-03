import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiCircularProgress, MuiNoSsr } from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-no-ssr-fallback-demo',
  imports: [MuiNoSsr, MuiCircularProgress, ReactSlot],
  template: `
    <mui-no-ssr [defer]="true">
      <p>{{ t({ en: 'Deferred content is ready.', ru: 'Отложенное содержимое готово.' }) }}</p>
      <ng-template reactSlot="fallback"><mui-circular-progress /></ng-template>
    </mui-no-ssr>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoSsrFallbackDemo {
  protected readonly t = t;
}

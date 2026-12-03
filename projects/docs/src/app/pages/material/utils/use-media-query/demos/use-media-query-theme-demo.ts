import { ChangeDetectionStrategy, Component } from '@angular/core';
import { muiMediaQuery } from 'ngx-mui-material';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  imports: [MuiTypography],
  selector: 'docs-use-media-query-theme-demo',
  template: `<mui-typography
    >{{ t({ en: 'Wider than the "md" breakpoint', ru: 'Шире точки «md»' }) }}:
    <b>{{ wide() }}</b></mui-typography
  >`,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UseMediaQueryThemeDemo {
  protected readonly t = t;
  protected readonly wide = muiMediaQuery((theme) => theme.breakpoints.up('md'));
}

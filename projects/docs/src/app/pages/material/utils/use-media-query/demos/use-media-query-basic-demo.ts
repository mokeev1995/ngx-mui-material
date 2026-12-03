import { ChangeDetectionStrategy, Component } from '@angular/core';
import { muiMediaQuery } from 'ngx-mui-material';
import { MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  imports: [MuiTypography],
  selector: 'docs-use-media-query-basic-demo',
  template: `<mui-typography
    >{{ t({ en: 'min-width: 600px', ru: 'min-width: 600px' }) }}:
    <b>{{ matches() }}</b></mui-typography
  >`,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UseMediaQueryBasicDemo {
  protected readonly t = t;
  protected readonly matches = muiMediaQuery('(min-width:600px)');
}

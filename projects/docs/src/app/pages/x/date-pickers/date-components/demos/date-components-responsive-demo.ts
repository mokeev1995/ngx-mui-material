import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDesktopDatePicker, MuiMobileDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-responsive-demo',
  imports: [MuiDesktopDatePicker, MuiMobileDatePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-desktop-date-picker [label]="desktop" />
      <mui-mobile-date-picker [label]="mobile" />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsResponsiveDemo {
  protected readonly desktop = t({ en: 'Desktop: popover', ru: 'Desktop: всплывающее окно' });
  protected readonly mobile = t({ en: 'Mobile: dialog', ru: 'Mobile: диалог' });
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDesktopDateTimePicker, MuiMobileDateTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-time-components-responsive-demo',
  imports: [MuiDesktopDateTimePicker, MuiMobileDateTimePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-desktop-date-time-picker [label]="desktop" />
      <mui-mobile-date-time-picker [label]="mobile" />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimeComponentsResponsiveDemo {
  protected readonly desktop = t({ en: 'Desktop: popover', ru: 'Desktop: всплывающее окно' });
  protected readonly mobile = t({ en: 'Mobile: dialog', ru: 'Mobile: диалог' });
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDesktopTimePicker, MuiMobileTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-time-components-responsive-demo',
  imports: [MuiDesktopTimePicker, MuiMobileTimePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-desktop-time-picker [label]="desktop" />
      <mui-mobile-time-picker [label]="mobile" />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsResponsiveDemo {
  protected readonly desktop = t({ en: 'Desktop: popover', ru: 'Desktop: всплывающее окно' });
  protected readonly mobile = t({ en: 'Mobile: dialog', ru: 'Mobile: диалог' });
}

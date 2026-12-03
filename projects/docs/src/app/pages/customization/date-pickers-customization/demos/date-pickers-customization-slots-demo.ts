import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-date-pickers-customization-slots-demo',
  imports: [MuiDatePicker],
  template: `
    <mui-date-picker
      [label]="label"
      [slotProps]="slotProps"
      [sx]="{ width: 280, '& .MuiPickersOutlinedInput-root': { borderRadius: 4 } }"
      [(value)]="value"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickersCustomizationSlotsDemo {
  protected readonly label = t({
    en: 'Small, with an action bar',
    ru: 'Компактный, с панелью действий',
  });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
  // `slotProps` configures the parts of the picker: the text field and the popover's actions.
  protected readonly slotProps = {
    textField: { size: 'small' as const },
    actionBar: { actions: ['clear' as const, 'today' as const] },
  };
}

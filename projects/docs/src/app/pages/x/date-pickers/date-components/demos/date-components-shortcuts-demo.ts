import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { PickersShortcuts } from '@mui/x-date-pickers/PickersShortcuts';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-shortcuts-demo',
  imports: [MuiDatePicker],
  template: `<mui-date-picker
    [label]="label"
    [(value)]="value"
    [slots]="slots"
    [slotProps]="slotProps"
  />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsShortcutsDemo {
  protected readonly value = signal<Dayjs | null>(null);
  protected readonly label = t({ en: 'Pick a date', ru: 'Выберите дату' });
  protected readonly slots = { shortcuts: PickersShortcuts };
  protected readonly slotProps = {
    shortcuts: {
      items: [
        { label: t({ en: 'Today', ru: 'Сегодня' }), getValue: () => dayjs() },
        { label: t({ en: 'Tomorrow', ru: 'Завтра' }), getValue: () => dayjs().add(1, 'day') },
      ],
    },
  };
}

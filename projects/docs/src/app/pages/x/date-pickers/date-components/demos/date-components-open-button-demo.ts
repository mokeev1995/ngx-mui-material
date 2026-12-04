import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-open-button-demo',
  imports: [MuiDatePicker],
  template: `<mui-date-picker [label]="label" [(value)]="value" [slotProps]="slotProps" />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsOpenButtonDemo {
  protected readonly value = signal<Dayjs | null>(null);
  protected readonly label = t({ en: 'Date', ru: 'Дата' });
  protected readonly slotProps = {
    openPickerButton: { color: 'primary' as const },
    textField: { helperText: t({ en: 'Click the icon to open', ru: 'Нажмите на значок' }) },
  };
}

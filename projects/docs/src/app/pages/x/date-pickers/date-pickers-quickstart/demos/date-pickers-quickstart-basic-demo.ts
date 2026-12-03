import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import type { Dayjs } from 'dayjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-pickers-quickstart-basic-demo',
  imports: [MuiDatePicker],
  template: `
    <mui-date-picker [label]="label" [(value)]="value" />
    <p>{{ text() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickersQuickstartBasicDemo {
  protected readonly label = t({ en: 'Pick a date', ru: 'Выберите дату' });
  protected readonly value = signal<Dayjs | null>(null);
  protected readonly text = computed(() => {
    const value = this.value();
    return value
      ? t({ en: 'Selected: ', ru: 'Выбрано: ' }) + value.format('LL')
      : t({ en: 'Nothing selected', ru: 'Дата не выбрана' });
  });
}

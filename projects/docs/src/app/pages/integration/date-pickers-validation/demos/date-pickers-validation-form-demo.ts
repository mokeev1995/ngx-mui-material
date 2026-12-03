import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker, MuiTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-date-pickers-validation-form-demo',
  imports: [MuiDatePicker, MuiTimePicker, ReactiveFormsModule, JsonPipe],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-date-picker [label]="dateLabel" [minDate]="min" [formControl]="date" />
      <mui-time-picker [label]="timeLabel" [formControl]="time" />
    </div>
    <p>{{ dateLabel }}: {{ date.errors | json }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickersValidationFormDemo {
  protected readonly min = dayjs('2026-03-10');
  protected readonly dateLabel = t({ en: 'From 10 March', ru: 'С 10 марта' });
  protected readonly timeLabel = t({ en: 'Required time', ru: 'Время (обязательно)' });
  // The date is before `minDate` and the time is empty: both controls show their error at once.
  protected readonly date = new FormControl<Dayjs | null>(dayjs('2026-03-01'));
  protected readonly time = new FormControl<Dayjs | null>(null, Validators.required);

  constructor() {
    this.date.markAsTouched();
    this.time.markAsTouched();
  }
}

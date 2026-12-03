import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-forms-demo',
  imports: [MuiDatePicker, ReactiveFormsModule],
  template: `
    <mui-date-picker [label]="label" [formControl]="control" />
    <p>{{ control.touched ? status : '' }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsFormsDemo {
  protected readonly control = new FormControl<Dayjs | null>(null, Validators.required);
  protected readonly label = t({ en: 'Date of birth', ru: 'Дата рождения' });
  protected readonly status = t({
    en: 'Touched: the error shows once you leave',
    ru: 'Тронуто: ошибка видна после ухода',
  });
}

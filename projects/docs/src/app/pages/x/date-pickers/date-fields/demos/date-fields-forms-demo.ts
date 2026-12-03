import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import type { Dayjs } from 'dayjs';
import { MuiDateField } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-fields-forms-demo',
  imports: [MuiDateField, ReactiveFormsModule],
  template: ` <mui-date-field [label]="label" [formControl]="control" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldsFormsDemo {
  protected readonly control = new FormControl<Dayjs | null>(null, Validators.required);
  protected readonly label = t({ en: 'Required date', ru: 'Обязательная дата' });
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import type { DateOrTimeView } from '@mui/x-date-pickers/models';
import dayjs, { type Dayjs } from 'dayjs';
import { settle } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiStaticDateTimePicker } from './static-date-time-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiStaticDateTimePicker,
  root: '.MuiPickersLayout-root',
  features,
  inputs: {
    disabled: [true, false],
    minDateTime: [dayjs('2026-01-01T08:00'), dayjs('2026-02-01T08:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-03-18T10:30:00')];

@Component({
  imports: [MuiStaticDateTimePicker],
  template: `<mui-static-date-time-picker
    displayStaticWrapperAs="desktop"
    [views]="views"
    [(value)]="value"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly views: DateOrTimeView[] = ['day'];
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiStaticDateTimePicker, ReactiveFormsModule],
  template: `<mui-static-date-time-picker
    displayStaticWrapperAs="desktop"
    [formControl]="control"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly views: DateOrTimeView[] = ['day'];
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiStaticDateTimePicker, FormsModule],
  template: `<mui-static-date-time-picker
    displayStaticWrapperAs="desktop"
    [(ngModel)]="value"
    name="value"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  readonly views: DateOrTimeView[] = ['day'];
  value: Value = values[0];
}

@Component({
  imports: [MuiStaticDateTimePicker, FormField],
  template: `<mui-static-date-time-picker
    displayStaticWrapperAs="desktop"
    [formField]="form.field"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly views: DateOrTimeView[] = ['day'];
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const days = (el: HTMLElement) => [
  ...el.querySelectorAll<HTMLElement>('.MuiPickerDay-root[role="gridcell"]'),
];
describeFormControlContract<Value>({
  name: 'MuiStaticDateTimePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  // The time views are off (the day click would advance to them): the time stays the initial one.
  read: (el) => {
    const day = days(el).find((d) => d.classList.contains('Mui-selected'))?.textContent;
    return day ? dayjs(`2026-03-${day.padStart(2, '0')} 10:30`, 'YYYY-MM-DD HH:mm') : null;
  },
  write: async (el, value) => {
    days(el)
      .find((d) => d.textContent === String(value?.date()))!
      .click();
    await settle();
  },
  blur: (el) => {
    const day = days(el)[0]!;
    day.focus();
    day.blur();
  },
  isDisabled: (el) => days(el).every((d) => d.classList.contains('Mui-disabled')),
});

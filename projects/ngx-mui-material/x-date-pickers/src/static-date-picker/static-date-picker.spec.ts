import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiStaticDatePicker } from './static-date-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiStaticDatePicker,
  root: '.MuiPickersLayout-root',
  features,
  inputs: {
    disabled: [true, false],
    minDate: [dayjs('2026-01-01'), dayjs('2026-02-01')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04'), dayjs('2026-03-18')];

@Component({
  imports: [MuiStaticDatePicker],
  template: `<mui-static-date-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiStaticDatePicker, ReactiveFormsModule],
  template: `<mui-static-date-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiStaticDatePicker, FormsModule],
  template: `<mui-static-date-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiStaticDatePicker, FormField],
  template: `<mui-static-date-picker [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const buttons = (el: HTMLElement) => [
  ...el.querySelectorAll<HTMLElement>('.MuiPickerDay-root[role="gridcell"]'),
];
const selected = (el: HTMLElement) => buttons(el).find((b) => b.classList.contains('Mui-selected'));

describeFormControlContract<Value>({
  name: 'MuiStaticDatePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const text = selected(el)?.textContent;
    return text ? dayjs(`2026-03-${text.padStart(2, '0')}`) : null;
  },
  write: (el, value) => {
    buttons(el)
      .find((b) => b.textContent === String(value?.date()))!
      .click();
  },
  blur: (el) => {
    const button = buttons(el)[0]!;
    button.focus();
    button.blur();
  },
  isDisabled: (el) => buttons(el).every((b) => b.classList.contains('Mui-disabled')),
});

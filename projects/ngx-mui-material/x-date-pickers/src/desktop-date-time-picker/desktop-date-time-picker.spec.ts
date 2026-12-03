import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import dayjs, { type Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { describeFormControlContract } from '../../../test/forms-contract';
import { describeWrapperContract } from '../../../test/contract';
import { MuiDesktopDateTimePicker } from './desktop-date-time-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiDesktopDateTimePicker,
  root: '.MuiPickersTextField-root',
  features,
  domTarget: 'input',
  ariaLabelTarget: '.MuiPickersTextField-root',
  inputs: {
    label: ['Start', 'End'],
    disabled: [true, false],
    minDateTime: [dayjs('2026-01-01T08:00'), dayjs('2026-02-01T08:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-05-06T14:45:00')];

@Component({
  imports: [MuiDesktopDateTimePicker],
  template: `<mui-desktop-date-time-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiDesktopDateTimePicker, ReactiveFormsModule],
  template: `<mui-desktop-date-time-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiDesktopDateTimePicker, FormsModule],
  template: `<mui-desktop-date-time-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiDesktopDateTimePicker, FormField],
  template: `<mui-desktop-date-time-picker [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input')!;

/** Types a full date into the field's input as a user (or autofill) would. */
function type(el: HTMLElement, text: string): void {
  const field = input(el);
  const setter = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(field) as object,
    'value',
  )!.set!;
  setter.call(field, text);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

describeFormControlContract<Value>({
  name: 'MuiDesktopDateTimePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const text = input(el).value;
    return text ? dayjs(text, 'MM/DD/YYYY hh:mm A') : null;
  },
  write: (el, value) => type(el, value ? value.format('MM/DD/YYYY hh:mm A') : ''),
  blur: (el) => {
    const section = el.querySelector<HTMLElement>('[role="spinbutton"]')!;
    section.focus();
    section.blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => el.querySelector('.Mui-error') !== null,
});

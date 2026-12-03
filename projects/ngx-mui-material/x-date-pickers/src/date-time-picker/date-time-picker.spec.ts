import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import dayjs, { type Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { MuiDateTimePicker } from './date-time-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiDateTimePicker,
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
  imports: [MuiDateTimePicker],
  template: `<mui-date-time-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiDateTimePicker, ReactiveFormsModule],
  template: `<mui-date-time-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiDateTimePicker, FormsModule],
  template: `<mui-date-time-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiDateTimePicker, FormField],
  template: `<mui-date-time-picker [formField]="form.field" />`,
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
  name: 'MuiDateTimePicker',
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

@Component({
  imports: [MuiDateTimePicker],
  template: `<mui-date-time-picker
    [minDateTime]="min"
    [(value)]="value"
    (errored)="errors.push($event)"
    (opened)="opened.set(true)"
    (closed)="closed.set(true)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Behaviors {
  readonly min = dayjs('2026-03-01T09:00');
  readonly value = signal<Dayjs | null>(null);
  readonly errors: unknown[] = [];
  readonly opened = signal(false);
  readonly closed = signal(false);
}

describe('MuiDateTimePicker', () => {
  it('reports a validation error through (errored)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    type(el, '01/01/2026 07:00 AM');
    await flush();
    expect(host.errors.at(-1)).toBe('minDate');
  });

  it('opens the picker from the button and reports (opened)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    el.querySelector<HTMLElement>('[data-mui-picker-open-button]')!.click();
    await flush();
    expect(host.opened()).toBe(true);
    expect(document.querySelector('.MuiDateCalendar-root')).not.toBeNull();
  });
});

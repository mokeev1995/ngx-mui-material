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
import { MuiTimePicker } from './time-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiTimePicker,
  root: '.MuiPickersTextField-root',
  features,
  domTarget: 'input',
  ariaLabelTarget: '.MuiPickersTextField-root',
  inputs: {
    label: ['Start', 'End'],
    disabled: [true, false],
    minTime: [dayjs('2026-03-04T08:00'), dayjs('2026-03-04T09:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-03-04T14:45:00')];

@Component({
  imports: [MuiTimePicker],
  template: `<mui-time-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiTimePicker, ReactiveFormsModule],
  template: `<mui-time-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiTimePicker, FormsModule],
  template: `<mui-time-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiTimePicker, FormField],
  template: `<mui-time-picker [formField]="form.field" />`,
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
  name: 'MuiTimePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const text = input(el).value;
    return text ? dayjs(`2026-03-04 ${text}`, 'YYYY-MM-DD hh:mm A') : null;
  },
  write: (el, value) => type(el, value ? value.format('hh:mm A') : ''),
  blur: (el) => {
    const section = el.querySelector<HTMLElement>('[role="spinbutton"]')!;
    section.focus();
    section.blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => el.querySelector('.Mui-error') !== null,
});

@Component({
  imports: [MuiTimePicker],
  template: `<mui-time-picker
    [minTime]="min"
    [(value)]="value"
    (errored)="errors.push($event)"
    (opened)="opened.set(true)"
    (closed)="closed.set(true)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Behaviors {
  readonly min = dayjs('2026-03-04T09:00');
  readonly value = signal<Dayjs | null>(null);
  readonly errors: unknown[] = [];
  readonly opened = signal(false);
  readonly closed = signal(false);
}

@Component({
  imports: [MuiTimePicker, ReactiveFormsModule],
  template: `<mui-time-picker [minTime]="min" [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ReactiveLimit {
  readonly min = dayjs('2026-03-04T09:00');
  readonly control = new FormControl<Value>(dayjs('2026-03-04T10:00'));
}

describe('MuiTimePicker validation as a form error', () => {
  it('puts the picker error on the Reactive Forms control and clears it', async () => {
    const { el, host } = await renderHost(ReactiveLimit, [], features);
    type(el, '07:00 AM');
    await flush();
    expect(host.control.errors).toHaveProperty('minTime');
    type(el, '11:00 AM');
    await flush();
    expect(host.control.errors).toBeNull();
  });
});

describe('MuiTimePicker', () => {
  it('reports a validation error through (errored)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    type(el, '07:00 AM');
    await flush();
    expect(host.errors.at(-1)).toBe('minTime');
  });

  it('opens the picker from the button and reports (opened)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    el.querySelector<HTMLElement>('[data-mui-picker-open-button]')!.click();
    await flush();
    expect(host.opened()).toBe(true);
    expect(document.querySelector('.MuiMultiSectionDigitalClock-root')).not.toBeNull();
  });
});

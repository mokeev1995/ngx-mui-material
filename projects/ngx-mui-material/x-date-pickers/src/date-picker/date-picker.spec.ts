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
import { MuiDatePicker } from './date-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiDatePicker,
  root: '.MuiPickersTextField-root',
  features,
  domTarget: 'input',
  ariaLabelTarget: '.MuiPickersTextField-root',
  inputs: {
    label: ['Start', 'End'],
    disabled: [true, false],
    minDate: [dayjs('2026-01-01'), dayjs('2026-02-01')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04'), dayjs('2026-05-06')];

@Component({
  imports: [MuiDatePicker],
  template: `<mui-date-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiDatePicker, ReactiveFormsModule],
  template: `<mui-date-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiDatePicker, FormsModule],
  template: `<mui-date-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiDatePicker, FormField],
  template: `<mui-date-picker [formField]="form.field" />`,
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
  name: 'MuiDatePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const text = input(el).value;
    return text ? dayjs(text, 'MM/DD/YYYY') : null;
  },
  write: (el, value) => type(el, value ? value.format('MM/DD/YYYY') : ''),
  blur: (el) => {
    const section = el.querySelector<HTMLElement>('[role="spinbutton"]')!;
    section.focus();
    section.blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => el.querySelector('.Mui-error') !== null,
});

@Component({
  imports: [MuiDatePicker],
  template: `<mui-date-picker
    [minDate]="min"
    [(value)]="value"
    (errored)="errors.push($event)"
    (opened)="opened.set(true)"
    (closed)="closed.set(true)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Behaviors {
  readonly min = dayjs('2026-03-01');
  readonly value = signal<Dayjs | null>(null);
  readonly errors: unknown[] = [];
  readonly opened = signal(false);
  readonly closed = signal(false);
}

@Component({
  imports: [MuiDatePicker, ReactiveFormsModule],
  template: `<mui-date-picker [minDate]="min" [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ReactiveLimit {
  readonly min = dayjs('2026-03-01');
  readonly control = new FormControl<Value>(null);
}

@Component({
  imports: [MuiDatePicker, FormField],
  template: `<mui-date-picker [minDate]="min" [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalLimit {
  readonly min = dayjs('2026-03-01');
  readonly model = signal<{ field: Value }>({ field: null });
  readonly form = form(this.model);
}

describe('MuiDatePicker validation as a form error', () => {
  it('puts the picker error on the Reactive Forms control and clears it', async () => {
    const { el, host } = await renderHost(ReactiveLimit, [], features);
    type(el, '01/01/2026');
    await flush();
    expect(host.control.errors).toHaveProperty('minDate');
    expect(host.control.invalid).toBe(true);
    type(el, '04/01/2026');
    await flush();
    expect(host.control.errors).toBeNull();
  });

  it('puts the picker error on the Signal Forms field and clears it', async () => {
    const { el, host } = await renderHost(SignalLimit, [], features);
    type(el, '01/01/2026');
    await flush();
    expect(
      host.form
        .field()
        .errors()
        .map((e) => e.kind),
    ).toContain('minDate');
    type(el, '04/01/2026');
    await flush();
    expect(host.form.field().errors()).toEqual([]);
  });
});

describe('MuiDatePicker', () => {
  it('reports a validation error through (errored)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    type(el, '01/01/2026');
    await flush();
    expect(host.errors.at(-1)).toBe('minDate');
  });

  it('opens the calendar from the button and reports (opened)', async () => {
    const { el, host } = await renderHost(Behaviors, [], features);
    el.querySelector<HTMLElement>('[data-mui-picker-open-button]')!.click();
    await flush();
    expect(host.opened()).toBe(true);
    expect(document.querySelector('.MuiDateCalendar-root')).not.toBeNull();
  });
});

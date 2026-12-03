import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import { settle } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiStaticTimePicker } from './static-time-picker';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiStaticTimePicker,
  root: '.MuiPickersLayout-root',
  features,
  inputs: {
    disabled: [true, false],
    minTime: [dayjs('2026-03-04T08:00'), dayjs('2026-03-04T09:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-03-04T11:30:00')];

@Component({
  imports: [MuiStaticTimePicker],
  template: `<mui-static-time-picker [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiStaticTimePicker, ReactiveFormsModule],
  template: `<mui-static-time-picker [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiStaticTimePicker, FormsModule],
  template: `<mui-static-time-picker [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiStaticTimePicker, FormField],
  template: `<mui-static-time-picker [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const wheel = (el: HTMLElement) => el.querySelector<HTMLElement>('[role="listbox"]')!;

describeFormControlContract<Value>({
  name: 'MuiStaticTimePicker',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const label = wheel(el).getAttribute('aria-label') ?? '';
    const time = /Selected time is (.+)$/.exec(label)?.[1];
    return time ? dayjs(`2026-03-04 ${time}`, 'YYYY-MM-DD hh:mm A') : null;
  },
  write: async (el, value) => {
    // The hours view moves by one hour per arrow key (the clock face itself needs layout).
    const current = /Selected time is (.+)$/.exec(wheel(el).getAttribute('aria-label') ?? '')?.[1];
    const steps =
      (value?.hour() ?? 0) - dayjs(`2026-03-04 ${current}`, 'YYYY-MM-DD hh:mm A').hour();
    for (let i = 0; i < Math.abs(steps); i++) {
      wheel(el).dispatchEvent(
        new KeyboardEvent('keydown', {
          key: steps > 0 ? 'ArrowUp' : 'ArrowDown',
          bubbles: true,
          cancelable: true,
        }),
      );
      await settle();
    }
  },
  blur: (el) => {
    const target = wheel(el);
    target.focus();
    target.blur();
  },
  isDisabled: (el) =>
    [...el.querySelectorAll('[role="option"]')].every((o) => o.classList.contains('Mui-disabled')),
});

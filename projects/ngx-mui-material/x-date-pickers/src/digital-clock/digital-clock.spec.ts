import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiDigitalClock } from './digital-clock';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiDigitalClock,
  root: '.MuiDigitalClock-root',
  features,
  inputs: {
    disabled: [true, false],
    minTime: [dayjs('2026-03-04T08:00'), dayjs('2026-03-04T09:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-03-04T14:30:00')];

@Component({
  imports: [MuiDigitalClock],
  template: `<mui-digital-clock [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiDigitalClock, ReactiveFormsModule],
  template: `<mui-digital-clock [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiDigitalClock, FormsModule],
  template: `<mui-digital-clock [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiDigitalClock, FormField],
  template: `<mui-digital-clock [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const items = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[role="option"]')];
const selected = (el: HTMLElement) =>
  items(el).find((i) => i.getAttribute('aria-selected') === 'true');

describeFormControlContract<Value>({
  name: 'MuiDigitalClock',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const text = selected(el)?.textContent;
    return text ? dayjs(`2026-03-04 ${text}`, 'YYYY-MM-DD hh:mm A') : null;
  },
  write: (el, value) => {
    items(el)
      .find((i) => i.textContent === value?.format('hh:mm A'))!
      .click();
  },
  blur: (el) => {
    const item = items(el)[0]!;
    item.focus();
    item.blur();
  },
  isDisabled: (el) => items(el).every((i) => i.classList.contains('Mui-disabled')),
});

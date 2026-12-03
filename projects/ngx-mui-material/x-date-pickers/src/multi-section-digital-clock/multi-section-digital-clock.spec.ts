import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import { settle } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiMultiSectionDigitalClock } from './multi-section-digital-clock';

const features = [withDatePickers({ dateAdapter: AdapterDayjs })];

describeWrapperContract({
  wrapper: MuiMultiSectionDigitalClock,
  root: '.MuiMultiSectionDigitalClock-root',
  features,
  inputs: {
    disabled: [true, false],
    minTime: [dayjs('2026-03-04T08:00'), dayjs('2026-03-04T09:00')],
  },
});

type Value = Dayjs | null;
const values: [Value, Value] = [dayjs('2026-03-04T10:30:00'), dayjs('2026-03-04T14:45:00')];

@Component({
  imports: [MuiMultiSectionDigitalClock],
  template: `<mui-multi-section-digital-clock [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiMultiSectionDigitalClock, ReactiveFormsModule],
  template: `<mui-multi-section-digital-clock [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiMultiSectionDigitalClock, FormsModule],
  template: `<mui-multi-section-digital-clock [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiMultiSectionDigitalClock, FormField],
  template: `<mui-multi-section-digital-clock [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const section = (el: HTMLElement, label: string) =>
  [...el.querySelectorAll<HTMLElement>('[role="option"]')].filter(
    (i) => i.closest('[role="listbox"]')?.getAttribute('aria-label') === label,
  );
const pick = (el: HTMLElement, label: string) =>
  section(el, label).find((i) => i.getAttribute('aria-selected') === 'true')?.textContent;

describeFormControlContract<Value>({
  name: 'MuiMultiSectionDigitalClock',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  features,
  values,
  empty: null,
  read: (el) => {
    const hours = pick(el, 'Select hours');
    return hours
      ? dayjs(
          `2026-03-04 ${hours}:${pick(el, 'Select minutes')} ${pick(el, 'Select meridiem')}`,
          'YYYY-MM-DD hh:mm A',
        )
      : null;
  },
  write: async (el, value) => {
    const click = async (label: string, text: string | undefined) => {
      section(el, label)
        .find((i) => i.textContent === text)!
        .click();
      await settle();
    };
    await click('Select hours', value?.format('hh'));
    await click('Select minutes', value?.format('mm'));
    await click('Select meridiem', value?.format('A'));
  },
  blur: (el) => {
    const item = section(el, 'Select hours')[0]!;
    item.focus();
    item.blur();
  },
  isDisabled: (el) =>
    section(el, 'Select hours').every((i) => i.classList.contains('Mui-disabled')),
});

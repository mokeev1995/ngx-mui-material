import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiRating } from './rating';

describeWrapperContract({
  wrapper: MuiRating,
  root: '.MuiRating-root',
  inputs: {
    max: [5, 10],
    precision: [1, 0.5],
    size: ['small', 'large'],
    readOnly: [true, false],
  },
});

type Value = number | null;
const values: [Value, Value] = [2, 4];

@Component({
  imports: [MuiRating],
  template: `<mui-rating [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiRating, ReactiveFormsModule],
  template: `<mui-rating [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], { validators: Validators.required });
}

@Component({
  imports: [MuiRating, FormsModule],
  template: `<mui-rating [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiRating, FormField],
  template: `<mui-rating [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const stars = (el: HTMLElement) =>
  Array.from(el.querySelectorAll<HTMLInputElement>('input[type="radio"]'));

describeFormControlContract<Value>({
  name: 'MuiRating',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: null,
  read: (el) => Number(stars(el).find((star) => star.checked && star.value !== '')?.value) || null,
  write: (el, value) =>
    stars(el)
      .find((star) => star.value === String(value))!
      .click(),
  blur: (el) => {
    stars(el)[1]!.focus();
    stars(el)[1]!.blur();
  },
  isDisabled: (el) => el.querySelector('.MuiRating-root.Mui-disabled') !== null,
});

describe('MuiRating', () => {
  it('shows the value by the filled icons', async () => {
    const { el, host } = await renderHost(Plain);
    expect(el.querySelectorAll('.MuiRating-iconFilled')).toHaveLength(2);
    host.value.set(5);
    await flush();
    expect(el.querySelectorAll('.MuiRating-iconFilled')).toHaveLength(5);
  });
});

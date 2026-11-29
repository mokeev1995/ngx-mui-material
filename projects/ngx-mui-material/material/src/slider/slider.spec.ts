import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiSlider } from './slider';

describeWrapperContract({
  wrapper: MuiSlider,
  root: '.MuiSlider-root',
  domTarget: 'input',
  inputs: {
    color: ['secondary', 'primary'],
    size: ['small', 'medium'],
    marks: [true, false],
    min: [0, 10],
    step: [1, 5],
  },
});

type Value = number;
const values: [Value, Value] = [20, 60];

@Component({
  imports: [MuiSlider],
  template: `<mui-slider [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiSlider, ReactiveFormsModule],
  template: `<mui-slider [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.min(10),
  });
}

@Component({
  imports: [MuiSlider, FormsModule],
  template: `<mui-slider [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiSlider, FormField],
  template: `<mui-slider [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input[type="range"]')!;

/** Moves the thumb as a keyboard user would: React reads the native value and the change event. */
function slide(el: HTMLElement, value: number): void {
  const field = input(el);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  setter.call(field, String(value));
  field.dispatchEvent(new Event('change', { bubbles: true }));
}

describeFormControlContract<Value>({
  name: 'MuiSlider',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: 0,
  read: (el) => Number(input(el).value),
  write: (el, value) => slide(el, value),
  blur: (el) => {
    input(el).focus();
    input(el).blur();
  },
  isDisabled: (el) => input(el).disabled,
});

@Component({
  imports: [MuiSlider],
  template: `<mui-slider [(value)]="range" aria-label="Range" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Range {
  readonly range = signal<number | number[]>([20, 60]);
}

describe('MuiSlider', () => {
  it('supports a range value', async () => {
    const { el, host } = await renderHost(Range);
    const thumbs = Array.from(el.querySelectorAll<HTMLInputElement>('input[type="range"]'));
    expect(thumbs.map((thumb) => thumb.value)).toEqual(['20', '60']);
    host.range.set([10, 90]);
    await flush();
    expect(
      Array.from(el.querySelectorAll<HTMLInputElement>('input[type="range"]')).map((t) => t.value),
    ).toEqual(['10', '90']);
  });
});

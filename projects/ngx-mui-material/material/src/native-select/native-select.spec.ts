import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeFormControlContract } from '../../../test/forms-contract';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiNativeSelect, type MuiNativeOption } from './native-select';

describeWrapperContract({
  wrapper: MuiNativeSelect,
  root: '.MuiInputBase-root',
  domTarget: 'select',
  inputs: {
    size: ['small', 'medium'],
    fullWidth: [true, false],
    disableUnderline: [true, false],
  },
});

const options: MuiNativeOption[] = [
  { value: '', label: 'None' },
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gamma', disabled: true },
];

type Value = string;
const values: [Value, Value] = ['a', 'b'];

@Component({
  imports: [MuiNativeSelect],
  template: `<mui-native-select [options]="options" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly options = options;
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiNativeSelect, ReactiveFormsModule],
  template: `<mui-native-select [options]="options" [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly options = options;
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiNativeSelect, FormsModule],
  template: `<mui-native-select [options]="options" [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  readonly options = options;
  value: Value = values[0];
}

@Component({
  imports: [MuiNativeSelect, FormField],
  template: `<mui-native-select [options]="options" [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly options = options;
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const select = (el: HTMLElement) => el.querySelector<HTMLSelectElement>('select')!;

describeFormControlContract<Value>({
  name: 'MuiNativeSelect',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: '',
  read: (el) => select(el).value,
  write: (el, value) => {
    select(el).value = value;
    select(el).dispatchEvent(new Event('change', { bubbles: true }));
  },
  blur: (el) => {
    select(el).focus();
    select(el).blur();
  },
  isDisabled: (el) => select(el).disabled,
  hasError: (el) => el.querySelector('.MuiInputBase-root')!.classList.contains('Mui-error'),
});

@Component({
  imports: [MuiNativeSelect],
  template: `<mui-native-select [(value)]="value" [options]="options" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Numeric {
  readonly value = signal<string | number>(1);
  readonly options: MuiNativeOption[] = [
    { value: 1, label: 'One' },
    { value: 2, label: 'Two' },
  ];
}

describe('MuiNativeSelect', () => {
  it('gives back the number of a numeric option, not its text', async () => {
    const { el, host } = await renderHost(Numeric);
    await flush();
    const target = select(el);
    target.value = '2';
    target.dispatchEvent(new Event('change', { bubbles: true }));
    await flush();
    expect(host.value()).toBe(2);
  });

  it('renders one <option> per entry of options, with its label and disabled state', async () => {
    const { el } = await renderHost(Plain);
    await flush();
    const rendered = Array.from(select(el).options);
    expect(rendered.map((o) => [o.value, o.textContent, o.disabled])).toEqual([
      ['', 'None', false],
      ['a', 'Alpha', false],
      ['b', 'Beta', false],
      ['c', 'Gamma', true],
    ]);
  });
});

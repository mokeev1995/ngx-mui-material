import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiFormControlLabel } from '../form-control-label/form-control-label';
import { MuiRadio } from '../radio/radio';
import { MuiRadioGroup } from './radio-group';

describeWrapperContract({
  wrapper: MuiRadioGroup,
  root: '.MuiFormGroup-root',
  inputs: { row: [true, false], name: ['group-a', 'group-b'] },
  content: 'Content',
});

type Value = string;
const values: [Value, Value] = ['a', 'b'];

@Component({
  imports: [MuiRadioGroup, MuiRadio, MuiFormControlLabel],
  template: `<mui-radio-group [(value)]="value">
    <mui-form-control-label label="A"><mui-radio value="a" /></mui-form-control-label>
    <mui-form-control-label label="B"><mui-radio value="b" /></mui-form-control-label>
  </mui-radio-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiRadioGroup, MuiRadio, MuiFormControlLabel, ReactiveFormsModule],
  template: `<mui-radio-group [formControl]="control">
    <mui-form-control-label label="A"><mui-radio value="a" /></mui-form-control-label>
    <mui-form-control-label label="B"><mui-radio value="b" /></mui-form-control-label>
  </mui-radio-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiRadioGroup, MuiRadio, MuiFormControlLabel, FormsModule],
  template: `<mui-radio-group [(ngModel)]="value" name="value">
    <mui-form-control-label label="A"><mui-radio value="a" /></mui-form-control-label>
    <mui-form-control-label label="B"><mui-radio value="b" /></mui-form-control-label>
  </mui-radio-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiRadioGroup, MuiRadio, MuiFormControlLabel, FormField],
  template: `<mui-radio-group [formField]="form.field">
    <mui-form-control-label label="A"><mui-radio value="a" /></mui-form-control-label>
    <mui-form-control-label label="B"><mui-radio value="b" /></mui-form-control-label>
  </mui-radio-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const radios = (el: HTMLElement) =>
  Array.from(el.querySelectorAll<HTMLInputElement>('input[type="radio"]'));

describeFormControlContract<Value>({
  name: 'MuiRadioGroup',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: '',
  read: (el) => radios(el).find((radio) => radio.checked)?.value ?? '',
  write: (el, value) =>
    radios(el)
      .find((radio) => radio.value === value)!
      .click(),
  blur: (el) => {
    radios(el)[0]!.focus();
    radios(el)[0]!.blur();
  },
  isDisabled: (el) => radios(el).every((radio) => radio.disabled),
});

@Component({
  imports: [MuiRadioGroup, MuiRadio, MuiFormControlLabel],
  template: `@for (option of options(); track option) {
    <mui-radio-group [(value)]="value">
      <mui-form-control-label [label]="option"
        ><mui-radio [value]="option"
      /></mui-form-control-label>
    </mui-radio-group>
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Looped {
  readonly options = signal(['x']);
  readonly value = signal('');
}

describe('MuiRadioGroup', () => {
  it('shares one name among its radios', async () => {
    const { el } = await renderHost(Plain);
    const names = new Set(radios(el).map((radio) => radio.name));
    expect(names.size).toBe(1);
    expect([...names][0]).not.toBe('');
  });

  it('keeps radios nested in @for working', async () => {
    const { el, host } = await renderHost(Looped);
    radios(el)[0]!.click();
    await flush();
    expect(host.value()).toBe('x');
  });
});

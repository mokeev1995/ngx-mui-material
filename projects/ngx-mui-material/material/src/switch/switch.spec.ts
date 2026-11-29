import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiFormControlLabel } from '../form-control-label/form-control-label';
import { MuiSwitch } from './switch';

describeWrapperContract({
  wrapper: MuiSwitch,
  root: '.MuiSwitch-root',
  domTarget: 'input',
  inputs: {
    color: ['secondary', 'primary'],
    size: ['small', 'medium'],
    edge: ['start', false],
    disableRipple: [true, false],
  },
});

type Value = boolean;
const values: [Value, Value] = [true, false];

@Component({
  imports: [MuiSwitch],
  template: `<mui-switch [(checked)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiSwitch, ReactiveFormsModule],
  template: `<mui-switch [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.requiredTrue,
  });
}

@Component({
  imports: [MuiSwitch, FormsModule],
  template: `<mui-switch [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiSwitch, FormField],
  template: `<mui-switch [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input')!;

describeFormControlContract<Value>({
  name: 'MuiSwitch',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: false,
  read: (el) => input(el).checked,
  write: (el, value) => {
    if (input(el).checked !== value) input(el).click();
  },
  blur: (el) => {
    input(el).focus();
    input(el).blur();
  },
  isDisabled: (el) => input(el).disabled,
});

@Component({
  imports: [MuiSwitch, MuiFormControlLabel, ReactiveFormsModule],
  template: `<mui-form-control-label label="Agree" [disabled]="disabled()">
    <mui-switch [formControl]="control" />
  </mui-form-control-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {
  readonly control = new FormControl(false, { nonNullable: true });
  readonly disabled = signal(false);
}

@Component({
  imports: [MuiSwitch],
  template: `<mui-switch aria-label="Agree" id="agree" title="Hint" [(checked)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithAttributes {
  readonly value = signal(false);
}

describe('MuiSwitch', () => {
  it('toggles the control of a form control label by clicking the label text', async () => {
    const { el, host } = await renderHost(Labelled);
    expect(el.textContent).toContain('Agree');
    el.querySelector<HTMLElement>('label')!.click();
    await flush();
    expect(host.control.value).toBe(true);
    expect(input(el).checked).toBe(true);
  });

  it('follows the disabled state of the form control label', async () => {
    const { el, host } = await renderHost(Labelled);
    host.disabled.set(true);
    await flush();
    expect(input(el).disabled).toBe(true);
  });

  it('puts id, aria-label and title on the native input', async () => {
    const { el } = await renderHost(WithAttributes);
    expect(input(el).id).toBe('agree');
    expect(input(el).getAttribute('aria-label')).toBe('Agree');
    expect(input(el).title).toBe('Hint');
    expect(el.querySelector('.MuiSwitch-root')?.hasAttribute('aria-label')).toBe(false);
  });
});

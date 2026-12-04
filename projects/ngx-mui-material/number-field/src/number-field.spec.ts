import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../test/act';
import { describeWrapperContract } from '../../test/contract';
import { describeFormControlContract } from '../../test/forms-contract';
import { renderHost } from '../../test/render';
import { MuiNumberField } from './number-field';

describeWrapperContract({
  wrapper: MuiNumberField,
  root: '.MuiFormControl-root',
  domTarget: 'input',
  ariaLabelTarget: 'input',
  inputs: {
    label: ['Guests', 'Seats'],
    size: ['small', 'medium'],
    disabled: [true, false],
    min: [0, 1],
    max: [10, 20],
    step: [1, 5],
  },
});

type Value = number | null;
const values: [Value, Value] = [4, 7];

@Component({
  imports: [MuiNumberField],
  template: `<mui-number-field [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiNumberField, ReactiveFormsModule],
  template: `<mui-number-field [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiNumberField, FormsModule],
  template: `<mui-number-field [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiNumberField, FormField],
  template: `<mui-number-field [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input')!;

/** Types text into the input as a user (or autofill) would: React reads the native value. */
function type(el: HTMLElement, text: string): void {
  const field = input(el);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  setter.call(field, text);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

describeFormControlContract<Value>({
  name: 'MuiNumberField',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: null,
  read: (el) => (input(el).value === '' ? null : Number(input(el).value)),
  // The user types and leaves the field: Base UI keeps the typed text while the input has focus.
  write: (el, value) => {
    input(el).focus();
    type(el, value === null ? '' : String(value));
    input(el).blur();
  },
  blur: (el) => {
    input(el).focus();
    input(el).blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => el.querySelector('.Mui-error') !== null,
});

@Component({
  imports: [MuiNumberField],
  template: `<mui-number-field label="Guests" [value]="2" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {}

@Component({
  imports: [MuiNumberField],
  template: `<mui-number-field
    [(value)]="value"
    [min]="0"
    [max]="10"
    [step]="2"
    incrementLabel="More"
    decrementLabel="Less"
    (valueCommitted)="committed.push($event)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Stepping {
  readonly value = signal<Value>(4);
  readonly committed: Value[] = [];
}

@Component({
  imports: [MuiNumberField],
  template: `<mui-number-field [(value)]="value" [format]="format" locale="de-DE" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Formatted {
  readonly value = signal<Value>(1234.5);
  readonly format = { style: 'currency', currency: 'EUR' } as const;
}

const press = (el: HTMLElement, label: string) =>
  el.querySelector<HTMLElement>(`button[aria-label="${label}"]`)!;

describe('MuiNumberField', () => {
  it('links the label and the step buttons to the input', async () => {
    const { el } = await renderHost(Labelled);
    const id = input(el).id;
    expect(id).not.toBe('');
    expect(el.querySelector('label')?.getAttribute('for')).toBe(id);
    for (const button of Array.from(el.querySelectorAll('button'))) {
      expect(button.getAttribute('aria-controls')).toBe(id);
    }
  });

  it('steps with the buttons by step and stops at the limits', async () => {
    const { el, host } = await renderHost(Stepping);
    press(el, 'More').click();
    await flush();
    expect(host.value()).toBe(6);
    host.value.set(10);
    await flush();
    press(el, 'More').click();
    await flush();
    expect(host.value()).toBe(10);
    press(el, 'Less').click();
    await flush();
    expect(host.value()).toBe(8);
  });

  it('steps with the arrow keys', async () => {
    const { el, host } = await renderHost(Stepping);
    input(el).focus();
    input(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    await flush();
    expect(host.value()).toBe(6);
  });

  it('keeps every character of fast typing', async () => {
    const { el, host } = await renderHost(Plain);
    for (const text of ['1', '12', '123', '1234', '12345']) type(el, text);
    await flush();
    expect(host.value()).toBe(12345);
  });

  it('clears to null', async () => {
    const { el, host } = await renderHost(Plain);
    type(el, '');
    await flush();
    expect(host.value()).toBeNull();
  });

  it('reports the committed value when the input is left', async () => {
    const { el, host } = await renderHost(Stepping);
    input(el).focus();
    type(el, '8');
    input(el).blur();
    await flush();
    expect(host.committed.at(-1)).toBe(8);
  });

  it('shows the value formatted with the format and locale, the model stays a number', async () => {
    const { el, host } = await renderHost(Formatted);
    expect(input(el).value.replace(/\u00a0/g, ' ')).toBe('1.234,50 €');
    expect(host.value()).toBe(1234.5);
  });
});

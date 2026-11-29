import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiTextareaAutosize } from './textarea-autosize';

describeWrapperContract({
  wrapper: MuiTextareaAutosize,
  root: 'textarea:not([aria-hidden])',
  inputs: { minRows: [1, 2], maxRows: [3, 4], placeholder: ['a', 'b'] },
});

type Value = string;
const values: [Value, Value] = ['first', 'second'];

@Component({
  imports: [MuiTextareaAutosize],
  template: `<mui-textarea-autosize [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiTextareaAutosize, ReactiveFormsModule],
  template: `<mui-textarea-autosize [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiTextareaAutosize, FormsModule],
  template: `<mui-textarea-autosize [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiTextareaAutosize, FormField],
  template: `<mui-textarea-autosize [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) =>
  el.querySelector<HTMLTextAreaElement>('textarea:not([aria-hidden])')!;

/** Types into the input as a user would: React reads the native value setter and the input event. */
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
  name: 'MuiTextareaAutosize',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: '',
  read: (el) => input(el).value,
  write: (el, value) => type(el, value),
  blur: (el) => {
    input(el).focus();
    input(el).blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => input(el).getAttribute('aria-invalid') === 'true',
});

@Component({
  imports: [MuiTextareaAutosize],
  template: `<mui-textarea-autosize aria-label="Name" id="name-field" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {
  readonly value = signal('');
}

describe('MuiTextareaAutosize', () => {
  it('moves id and aria-label of the host to the textarea', async () => {
    const { el } = await renderHost(Labelled);
    expect(input(el).getAttribute('aria-label')).toBe('Name');
    expect(input(el).id).toBe('name-field');
  });

  it('keeps every character of fast typing', async () => {
    const { el, host } = await renderHost(Plain);
    host.value.set('');
    await flush();
    const text = 'abcdefghijklmnopqrst';
    for (let i = 1; i <= text.length; i++) type(el, text.slice(0, i));
    await flush();
    expect(host.value()).toBe(text);
  });

  it('sets aria-invalid when the form shows an error', async () => {
    const { el, host } = await renderHost(Reactive);
    host.control.setValue('');
    await flush();
    input(el).focus();
    input(el).blur();
    await flush();
    expect(input(el).getAttribute('aria-invalid')).toBe('true');
  });
});

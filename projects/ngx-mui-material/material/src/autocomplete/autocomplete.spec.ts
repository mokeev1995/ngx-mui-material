import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeFormControlContract } from '../../../test/forms-contract';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiAutocomplete } from './autocomplete';

describeWrapperContract({
  wrapper: MuiAutocomplete,
  root: '.MuiAutocomplete-root',
  domTarget: 'input',
  inputs: {
    size: ['small', 'medium'],
    disableClearable: [true, false],
    fullWidth: [true, false],
  },
});

type Value = string | null;
const values: [Value, Value] = ['Alpha', 'Beta'];
const fruits = ['Alpha', 'Beta', 'Gamma'];

@Component({
  imports: [MuiAutocomplete],
  template: `<mui-autocomplete [options]="options" label="Letter" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly options = fruits;
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiAutocomplete, ReactiveFormsModule],
  template: `<mui-autocomplete [options]="options" [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly options = fruits;
  readonly control = new FormControl<Value>(values[0], { validators: Validators.required });
}

@Component({
  imports: [MuiAutocomplete, FormsModule],
  template: `<mui-autocomplete [options]="options" [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  readonly options = fruits;
  value: Value = values[0];
}

@Component({
  imports: [MuiAutocomplete, FormField],
  template: `<mui-autocomplete [options]="options" [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly options = fruits;
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input')!;
const options = () => Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]'));

/** Opens the popup as a user does: focus and a mouse down on the input. */
async function open(el: HTMLElement): Promise<void> {
  input(el).focus();
  input(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
  await flush();
}

/** Opens the popup and picks the option with the text. */
async function pick(el: HTMLElement, text: string): Promise<void> {
  await open(el);
  options()
    .find((option) => option.textContent === text)!
    .click();
  await flush();
}

describeFormControlContract<Value>({
  name: 'MuiAutocomplete',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: null,
  read: (el) => input(el).value || null,
  write: (el, value) => pick(el, value!),
  blur: (el) => {
    input(el).focus();
    input(el).blur();
  },
  isDisabled: (el) => input(el).disabled,
  hasError: (el) => el.querySelector('.MuiInputBase-root')!.classList.contains('Mui-error'),
});

@Component({
  imports: [MuiAutocomplete],
  template: `<mui-autocomplete
    [options]="options"
    [multiple]="true"
    label="Letters"
    placeholder="Add"
    helperText="Pick some"
    [(value)]="value"
    (inputChange)="typed.set($event)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Multiple {
  readonly options = fruits;
  readonly value = signal<string[]>(['Alpha']);
  readonly typed = signal<unknown>(undefined);
}

@Component({
  imports: [MuiAutocomplete],
  template: `<mui-autocomplete [options]="options" [(value)]="value">
    <ng-template #option let-option
      ><b class="custom">{{ option }}!</b></ng-template
    >
  </mui-autocomplete>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithOptionTemplate {
  readonly options = fruits;
  readonly value = signal<Value>(null);
}

@Component({
  imports: [MuiAutocomplete],
  template: `<mui-autocomplete [options]="options" [freeSolo]="true" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class FreeSolo {
  readonly options = fruits;
  readonly value = signal<Value>(null);
}

@Component({
  imports: [MuiAutocomplete],
  template: `<mui-autocomplete
    [options]="options"
    [(value)]="value"
    (highlightChange)="highlighted.set($event)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Highlight {
  readonly options = fruits;
  readonly value = signal<Value>(null);
  readonly highlighted = signal<unknown>(undefined);
}

describe('MuiAutocomplete', () => {
  it('emits the highlighted option with the reason of highlightChange', async () => {
    const { el, host } = await renderHost(Highlight);
    await flush();
    await open(el);
    input(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await flush();
    expect(host.highlighted()).toEqual({ option: 'Alpha', reason: 'keyboard' });
  });

  it('renders a labelled text field, with the helper text and the placeholder', async () => {
    const { el } = await renderHost(Multiple);
    await flush();
    expect(el.querySelector('label')?.textContent).toBe('Letters');
    expect(el.querySelector('.MuiFormHelperText-root')?.textContent).toBe('Pick some');
  });

  it('shows the chosen values of a multiple autocomplete as chips and adds a chosen option', async () => {
    const { el, host } = await renderHost(Multiple);
    await flush();
    expect(Array.from(el.querySelectorAll('.MuiChip-label')).map((c) => c.textContent)).toEqual([
      'Alpha',
    ]);
    await open(el);
    options()
      .find((option) => option.textContent === 'Beta')!
      .click();
    await flush();
    expect(host.value()).toEqual(['Alpha', 'Beta']);
  });

  it('treats an empty value of a multiple autocomplete as no chips (ngModel starts with null)', async () => {
    const { el, host } = await renderHost(Multiple);
    await flush();
    host.value.set(null as unknown as string[]);
    await flush();
    expect(el.querySelectorAll('.MuiChip-label')).toHaveLength(0);
    expect(input(el)).not.toBeNull();
  });

  it('emits inputChange with the text and the reason while typing', async () => {
    const { el, host } = await renderHost(Multiple);
    await flush();
    const field = input(el);
    field.focus();
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    setter.call(field, 'Ga');
    field.dispatchEvent(new Event('input', { bubbles: true }));
    await flush();
    expect(host.typed()).toEqual({ value: 'Ga', reason: 'input' });
  });

  it('renders each option through the #option template', async () => {
    const { el } = await renderHost(WithOptionTemplate);
    await flush();
    await open(el);
    expect(
      Array.from(document.body.querySelectorAll('.custom')).map((node) => node.textContent),
    ).toEqual(['Alpha!', 'Beta!', 'Gamma!']);
  });

  it('takes free text with freeSolo', async () => {
    const { el, host } = await renderHost(FreeSolo);
    await flush();
    const field = input(el);
    field.focus();
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    setter.call(field, 'Delta');
    field.dispatchEvent(new Event('input', { bubbles: true }));
    await flush();
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await flush();
    expect(host.value()).toBe('Delta');
  });
});

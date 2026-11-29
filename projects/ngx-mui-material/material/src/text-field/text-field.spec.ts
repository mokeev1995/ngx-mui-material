import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { provideMui, withMuiFormErrors } from 'ngx-mui-material';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { ReactSlot } from 'ngx-react-interop';
import { MuiInputAdornment } from '../input-adornment/input-adornment';
import { MuiMenuItem } from '../menu-item/menu-item';
import { MuiTextField } from './text-field';

describeWrapperContract({
  wrapper: MuiTextField,
  root: '.MuiTextField-root',
  domTarget: 'input',
  inputs: {
    label: ['Name', 'Full name'],
    variant: ['filled', 'standard'],
    size: ['small', 'medium'],
    color: ['secondary', 'primary'],
    fullWidth: [true, false],
    placeholder: ['a', 'b'],
  },
});

type Value = string;
const values: [Value, Value] = ['first', 'second'];

@Component({
  imports: [MuiTextField],
  template: `<mui-text-field [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiTextField, ReactiveFormsModule],
  template: `<mui-text-field [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiTextField, FormsModule],
  template: `<mui-text-field [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiTextField, FormField],
  template: `<mui-text-field [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const input = (el: HTMLElement) => el.querySelector<HTMLInputElement>('input, textarea')!;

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
  name: 'MuiTextField',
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
  hasError: (el) => el.querySelector('.Mui-error') !== null,
});

@Component({
  imports: [MuiTextField, ReactiveFormsModule],
  template: `<mui-text-field
    label="Email"
    [formControl]="control"
    [error]="error()"
    [helperText]="helper()"
    [required]="required()"
    [pending]="pending()"
    [readonly]="readonly()"
    [multiline]="multiline()"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Configurable {
  readonly control = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)],
  });
  readonly error = signal<boolean | undefined>(undefined);
  readonly helper = signal<string | undefined>(undefined);
  readonly required = signal(false);
  readonly pending = signal(false);
  readonly readonly = signal(false);
  readonly multiline = signal(false);
}

@Component({
  imports: [MuiTextField],
  template: `<mui-text-field label="Name" [required]="true" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {
  readonly value = signal('');
}

const helperText = (el: HTMLElement) =>
  el.querySelector('.MuiFormHelperText-root')?.textContent ?? null;

describe('MuiTextField', () => {
  it('keeps every character of fast typing', async () => {
    const { el, host } = await renderHost(Plain);
    host.value.set('');
    await flush();
    const text = 'abcdefghijklmnopqrst';
    for (let i = 1; i <= text.length; i++) type(el, text.slice(0, i));
    await flush();
    expect(host.value()).toBe(text);
    expect(input(el).value).toBe(text);
  });

  it('shows the first Reactive Forms error as helper text once touched', async () => {
    const { el, host } = await renderHost(Configurable);
    expect(helperText(el)).toBeNull();
    input(el).focus();
    input(el).blur();
    await flush();
    expect(helperText(el)).toBe('This field is required');

    host.control.setValue('ab');
    await flush();
    expect(helperText(el)).toBe('Enter at least 3 characters');
  });

  it('takes error messages from withMuiFormErrors', async () => {
    const { el } = await renderHost(Configurable, [
      provideMui(withMuiFormErrors({ messages: { required: 'Please fill in' } })),
    ]);
    input(el).focus();
    input(el).blur();
    await flush();
    expect(helperText(el)).toBe('Please fill in');
  });

  it('explicit error and helperText win over the automatic ones', async () => {
    const { el, host, fixture } = await renderHost(Configurable);
    input(el).focus();
    input(el).blur();
    host.helper.set('Use your work email');
    host.error.set(false);
    fixture.detectChanges();
    await flush();
    expect(helperText(el)).toBe('Use your work email');
    expect(el.querySelector('.Mui-error')).toBeNull();
  });

  it('marks the label with an asterisk for a required validator', async () => {
    const { el } = await renderHost(Configurable);
    expect(el.querySelector('label')?.textContent).toContain('*');
  });

  it('marks the label with an asterisk for [required]', async () => {
    const { el } = await renderHost(Labelled);
    expect(el.querySelector('label')?.textContent).toContain('*');
  });

  it('shows a progress indicator while pending', async () => {
    const { el, host, fixture } = await renderHost(Configurable);
    expect(el.querySelector('.MuiCircularProgress-root')).toBeNull();
    host.pending.set(true);
    fixture.detectChanges();
    await flush();
    expect(el.querySelector('.MuiCircularProgress-root')).not.toBeNull();
    host.pending.set(false);
    fixture.detectChanges();
    await flush();
    expect(el.querySelector('.MuiCircularProgress-root')).toBeNull();
  });

  it('is read-only without losing the value', async () => {
    const { el, host, fixture } = await renderHost(Configurable);
    host.control.setValue('keep');
    host.readonly.set(true);
    fixture.detectChanges();
    await flush();
    expect(input(el).readOnly).toBe(true);
    expect(input(el).value).toBe('keep');
  });

  it('renders a textarea when multiline', async () => {
    const { el, host, fixture } = await renderHost(Configurable);
    expect(el.querySelector('textarea')).toBeNull();
    host.multiline.set(true);
    fixture.detectChanges();
    await flush();
    expect(el.querySelector('textarea')).not.toBeNull();
  });
});

@Component({
  imports: [MuiTextField, MuiInputAdornment, ReactSlot],
  template: `<mui-text-field label="Price" [pending]="true" [readonly]="false">
    <ng-template reactSlot="startAdornment"
      ><mui-input-adornment position="start">$</mui-input-adornment></ng-template
    >
    <ng-template reactSlot="endAdornment"
      ><mui-input-adornment position="end">USD</mui-input-adornment></ng-template
    >
  </mui-text-field>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Adorned {}

describe('MuiTextField adornments', () => {
  it('takes adornments from templates and puts the pending indicator after them', async () => {
    const { el } = await renderHost(Adorned);
    expect(el.querySelector('.MuiInputAdornment-positionStart')?.textContent).toContain('$');
    const ends = [...el.querySelectorAll('.MuiInputAdornment-positionEnd')];
    expect(ends[0]?.textContent).toContain('USD');
    expect(ends[1]?.querySelector('.MuiCircularProgress-root')).not.toBeNull();
    expect(el.querySelector('.MuiCircularProgress-root')).not.toBeNull();
  });
});

describe('MuiTextField name', () => {
  it('leaves the native name attribute out when no name is set', async () => {
    const { el } = await renderHost(Plain);
    expect(input(el).hasAttribute('name')).toBe(false);
  });
});

@Component({
  imports: [MuiTextField],
  template: `<mui-text-field [slotProps]="{ input: { readOnly: true } }" value="fixed" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SlotReadOnly {}

describe('MuiTextField slotProps', () => {
  it('keeps a readOnly set through slotProps.input', async () => {
    const { el } = await renderHost(SlotReadOnly);
    expect(input(el).readOnly).toBe(true);
  });
});

@Component({
  imports: [MuiTextField, MuiMenuItem],
  template: `<mui-text-field [select]="true" label="Currency" [(value)]="value">
    <mui-menu-item value="usd">Dollar</mui-menu-item>
    <mui-menu-item value="eur">Euro</mui-menu-item>
  </mui-text-field>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SelectMode {
  readonly value = signal('usd');
}

describe('MuiTextField select mode', () => {
  afterEach(() => {
    document.body.querySelectorAll('.MuiPopover-root').forEach((node) => node.remove());
  });

  it('shows the chosen menu item and changes the value through the menu', async () => {
    const { el, host } = await renderHost(SelectMode);
    await flush();
    const combobox = el.querySelector<HTMLElement>('[role="combobox"]')!;
    expect(combobox.textContent).toBe('Dollar');
    combobox.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    const options = Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]'));
    expect(options.map((o) => o.textContent)).toEqual(['Dollar', 'Euro']);
    options[1]!.click();
    await flush();
    expect(host.value()).toBe('eur');
    expect(combobox.textContent).toBe('Euro');
  });
});

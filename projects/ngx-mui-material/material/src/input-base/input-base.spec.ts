import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { ReactSlot } from 'ngx-react-interop';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiInputAdornment } from '../input-adornment/input-adornment';
import { MuiInputBase } from './input-base';

describeWrapperContract({
  wrapper: MuiInputBase,
  root: '.MuiInputBase-root',
  domTarget: 'input',
  inputs: { placeholder: ['a', 'b'], fullWidth: [true, false], size: ['small', 'medium'] },
});

type Value = string;
const values: [Value, Value] = ['first', 'second'];

@Component({
  imports: [MuiInputBase],
  template: `<mui-input-base [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiInputBase, ReactiveFormsModule],
  template: `<mui-input-base [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiInputBase, FormsModule],
  template: `<mui-input-base [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiInputBase, FormField],
  template: `<mui-input-base [formField]="form.field" />`,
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
  name: 'MuiInputBase',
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
  imports: [MuiInputBase, ReactiveFormsModule],
  template: `<mui-input-base [formControl]="control" [pending]="pending()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Pending {
  readonly control = new FormControl('', { nonNullable: true, validators: Validators.required });
  readonly pending = signal(false);
}

describe('MuiInputBase', () => {
  it('shows a progress indicator while pending', async () => {
    const { el, host, fixture } = await renderHost(Pending);
    expect(el.querySelector('.MuiCircularProgress-root')).toBeNull();
    host.pending.set(true);
    fixture.detectChanges();
    await flush();
    expect(el.querySelector('.MuiCircularProgress-root')).not.toBeNull();
  });

  it('moves id and aria-label of the host to the native input', async () => {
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
});

@Component({
  imports: [MuiInputBase],
  template: `<mui-input-base aria-label="Name" id="name-field" [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {
  readonly value = signal('');
}

@Component({
  imports: [MuiInputBase, MuiInputAdornment, ReactSlot],
  template: `<mui-input-base [pending]="true">
    <ng-template reactSlot="endAdornment"
      ><mui-input-adornment position="end">kg</mui-input-adornment></ng-template
    >
  </mui-input-base>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Adorned {}

describe('MuiInputBase adornments', () => {
  it('takes an adornment from a template and puts the pending indicator after it', async () => {
    const { el } = await renderHost(Adorned);
    const ends = [...el.querySelectorAll('.MuiInputAdornment-positionEnd')];
    expect(ends[0]?.textContent).toContain('kg');
    expect(ends[1]?.querySelector('.MuiCircularProgress-root')).not.toBeNull();
  });
});

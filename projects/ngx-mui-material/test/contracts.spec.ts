import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from './act';
import { describeWrapperContract } from './contract';
import { describeFormControlContract } from './forms-contract';
import { TestCheckbox, TestTextField } from './test-controls';

// The contract helpers checked on the test controls built from the core primitives.

describeWrapperContract({
  wrapper: TestTextField,
  root: '.MuiTextField-root',
  domTarget: 'input',
  inputs: { label: ['First', 'Second'], value: ['a', 'b'] },
  noClick: true,
});

const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
const textInput = (el: HTMLElement) => el.querySelector('input') as HTMLInputElement;

@Component({
  imports: [TestTextField],
  template: `<test-text-field [(value)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TextPlain {
  readonly value = signal('one');
}
@Component({
  imports: [TestTextField, ReactiveFormsModule],
  template: `<test-text-field [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TextReactive {
  readonly control = new FormControl('one', { nonNullable: true, validators: Validators.required });
}
@Component({
  imports: [TestTextField, FormsModule],
  template: `<test-text-field [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TextNgModel {
  value = 'one';
}
@Component({
  imports: [TestTextField, FormField],
  template: `<test-text-field [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TextSignalForms {
  readonly model = signal({ field: 'one' });
  readonly form = form(this.model, (path) => required(path.field));
}

describeFormControlContract({
  name: 'TestTextField',
  hosts: {
    plain: TextPlain,
    reactive: TextReactive,
    ngModel: TextNgModel,
    signalForms: TextSignalForms,
  },
  values: ['one', 'two'],
  empty: '',
  read: (el) => textInput(el).value,
  write: (el, value) => {
    setValue.call(textInput(el), value);
    textInput(el).dispatchEvent(new Event('input', { bubbles: true }));
  },
  blur: (el) => {
    textInput(el).focus();
    textInput(el).blur();
  },
  isDisabled: (el) => textInput(el).disabled,
  hasError: (el) => el.querySelector('.MuiInputBase-root.Mui-error') !== null,
});

const checkbox = (el: HTMLElement) =>
  el.querySelector('input[type="checkbox"]') as HTMLInputElement;

@Component({
  imports: [TestCheckbox],
  template: `<test-checkbox [(checked)]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CheckPlain {
  readonly value = signal(true);
}
@Component({
  imports: [TestCheckbox, ReactiveFormsModule],
  template: `<test-checkbox [formControl]="control" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CheckReactive {
  readonly control = new FormControl(true, {
    nonNullable: true,
    validators: Validators.requiredTrue,
  });
}
@Component({
  imports: [TestCheckbox, FormsModule],
  template: `<test-checkbox [(ngModel)]="value" name="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CheckNgModel {
  value = true;
}
@Component({
  imports: [TestCheckbox, FormField],
  template: `<test-checkbox [formField]="form.field" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CheckSignalForms {
  readonly model = signal({ field: true });
  readonly form = form(this.model);
}

describeFormControlContract({
  name: 'TestCheckbox',
  hosts: {
    plain: CheckPlain,
    reactive: CheckReactive,
    ngModel: CheckNgModel,
    signalForms: CheckSignalForms,
  },
  values: [true, false],
  empty: false,
  read: (el) => checkbox(el).checked,
  write: async (el, value) => {
    if (checkbox(el).checked !== value) checkbox(el).click();
    await flush();
  },
  blur: (el) => {
    checkbox(el).focus();
    checkbox(el).blur();
  },
  isDisabled: (el) => checkbox(el).disabled,
});

describe('renderWrapper', () => {
  it('removes the wrapper from the document when the testing module is reset', async () => {
    const { renderWrapper } = await import('./render');
    const { TestBed } = await import('@angular/core/testing');
    const { host } = await renderWrapper(TestTextField);
    expect(document.body.contains(host)).toBe(true);
    TestBed.resetTestingModule();
    expect(document.body.contains(host)).toBe(false);
  });
});

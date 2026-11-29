import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  type AsyncValidatorFn,
} from '@angular/forms';
import { FormField, form, minLength, required } from '@angular/forms/signals';
import { flush, settle } from '../../../test/act';
import { TestCheckbox, TestTextField } from '../../../test/test-controls';
import { provideMui } from '../providers/provide-mui';
import { withMuiFormErrors } from './form-errors';
import { MuiFormControlBinding } from './mui-form-control-binding';
import { provideMuiValueHost } from './value-host';

function input(el: HTMLElement): HTMLInputElement {
  return el.querySelector('input') as HTMLInputElement;
}

async function type(el: HTMLElement, text: string): Promise<void> {
  const field = input(el);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  setter.call(field, text);
  field.dispatchEvent(new Event('input', { bubbles: true }));
  await flush();
}

async function blur(el: HTMLElement): Promise<void> {
  input(el).focus();
  input(el).blur();
  await flush();
}

function helperText(el: HTMLElement): string | undefined {
  return el.querySelector('.MuiFormHelperText-root')?.textContent ?? undefined;
}

function hasError(el: HTMLElement): boolean {
  return el.querySelector('.MuiInputBase-root.Mui-error') !== null;
}

async function render<T>(type: new () => T, providers: unknown[] = []) {
  TestBed.configureTestingModule({ providers: [provideMui(), ...(providers as never[])] });
  const fixture = TestBed.createComponent(type);
  await settle(4);
  return { host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement, fixture };
}

afterEach(() => TestBed.resetTestingModule());

describe('form controls without forms', () => {
  @Component({
    imports: [TestTextField],
    template: `<test-text-field [(value)]="value" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly value = signal('hello');
  }

  it('[(value)] is not overridden by the form binding', async () => {
    const { host, el } = await render(Host);
    expect(input(el).value).toBe('hello');
    await type(el, 'typed');
    expect(host.value()).toBe('typed');
  });
});

describe('Reactive Forms', () => {
  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<form [formGroup]="group" (ngSubmit)="(0)">
      <test-text-field formControlName="name" />
      <button type="submit">Send</button>
    </form>`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly group = new FormGroup({
      name: new FormControl('init', [Validators.required, Validators.minLength(3)]),
    });
  }

  it('writes, reads, disables and resets', async () => {
    const { host, el } = await render(Host);
    const control = host.group.controls.name;
    expect(input(el).value).toBe('init');

    await type(el, 'abcd');
    expect(control.value).toBe('abcd');

    control.setValue('set');
    await flush();
    expect(input(el).value).toBe('set');

    control.disable();
    await flush();
    expect(input(el).disabled).toBe(true);

    control.enable();
    control.reset('');
    await flush();
    expect(input(el).value).toBe('');
    expect(input(el).disabled).toBe(false);
  });

  it('marks the control touched on blur', async () => {
    const { host, el } = await render(Host);
    await blur(el);
    expect(host.group.controls.name.touched).toBe(true);
  });

  it('shows the error with a message once touched', async () => {
    const { el } = await render(Host);
    await type(el, '');
    expect(hasError(el)).toBe(false);

    await blur(el);

    expect(hasError(el)).toBe(true);
    expect(helperText(el)).toBe('This field is required');
  });

  it('marks the field required when the control has Validators.required', async () => {
    const { el } = await render(Host);
    expect(input(el).required).toBe(true);
  });

  it('uses messages from withMuiFormErrors, with error parameters', async () => {
    const { el } = await render(Host, [
      withMuiFormErrorsProviders({
        messages: { minlength: (error) => `min ${String(error['requiredLength'])}` },
      }),
    ]);
    await type(el, 'ab');
    await blur(el);
    expect(helperText(el)).toBe('min 3');
  });

  it("showWhen 'submitted' waits for the form submit", async () => {
    const { el } = await render(Host, [withMuiFormErrorsProviders({ showWhen: 'submitted' })]);
    await type(el, '');
    await blur(el);
    expect(hasError(el)).toBe(false);

    (el.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    await flush();

    expect(hasError(el)).toBe(true);
  });

  it("showWhen 'dirty' shows errors while typing", async () => {
    const { el } = await render(Host, [withMuiFormErrorsProviders({ showWhen: 'dirty' })]);
    await type(el, 'a');
    expect(hasError(el)).toBe(true);
  });

  it('stops following the control when destroyed', async () => {
    const { host, fixture } = await render(Host);
    fixture.destroy();
    expect(() => host.group.controls.name.setValue('after')).not.toThrow();
  });
});

describe('pending async validation', () => {
  let resolve: (value: null) => void = () => undefined;
  const slow: AsyncValidatorFn = () => new Promise((done) => (resolve = done));

  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<test-text-field [formControl]="control" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly control = new FormControl('x', { asyncValidators: slow });
  }

  it('reports pending while an async validator runs', async () => {
    const { el } = await render(Host);
    expect(input(el).getAttribute('aria-busy')).toBe('true');
    resolve(null);
    await settle();
    expect(input(el).hasAttribute('aria-busy')).toBe(false);
  });
});

describe('template-driven forms', () => {
  @Component({
    imports: [TestTextField, FormsModule],
    template: `<test-text-field [(ngModel)]="value" name="value" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    value = 'model';
  }

  it('ngModel writes and reads', async () => {
    const { host, el } = await render(Host);
    await settle();
    expect(input(el).value).toBe('model');
    await type(el, 'typed');
    expect(host.value).toBe('typed');
  });
});

describe('Signal Forms', () => {
  @Component({
    imports: [TestTextField, FormField],
    template: `<test-text-field [formField]="profile.name" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly model = signal({ name: 'x' });
    readonly profile = form(this.model, (path) => {
      required(path.name, { message: 'Name is required' });
      minLength(path.name, 2);
    });
  }

  it('binds through FormValueControl: value, required, error message after touch', async () => {
    const { host, el } = await render(Host);
    expect(input(el).value).toBe('x');
    expect(input(el).required).toBe(true);

    await type(el, '');
    expect(host.model().name).toBe('');
    expect(hasError(el)).toBe(false);

    await blur(el);
    expect(hasError(el)).toBe(true);
    expect(helperText(el)).toBe('Name is required');
  });

  it('falls back to withMuiFormErrors messages for errors without a message', async () => {
    const { el } = await render(Host);
    await type(el, 'a');
    await blur(el);
    expect(helperText(el)).toBe('Enter at least 2 characters');
  });
});

describe('explicit inputs win over automatic state', () => {
  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<test-text-field
      [formControl]="control"
      [error]="false"
      helperText="Custom help"
      [disabled]="locked()"
    />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly control = new FormControl('', Validators.required);
    readonly locked = signal(false);
  }

  it('error and helperText inputs override, disabled input adds to the form state', async () => {
    const { host, el } = await render(Host);
    await blur(el);
    expect(hasError(el)).toBe(false);
    expect(helperText(el)).toBe('Custom help');

    host.locked.set(true);
    await flush();
    expect(input(el).disabled).toBe(true);
  });
});

describe('checkbox controls', () => {
  @Component({
    imports: [TestCheckbox, ReactiveFormsModule, FormField],
    template: `<test-checkbox [formControl]="agree" /><test-checkbox
        [formField]="terms.accepted"
      />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly agree = new FormControl(false, { nonNullable: true });
    readonly termsModel = signal({ accepted: true });
    readonly terms = form(this.termsModel);
  }

  it('bind `checked` with Reactive Forms and Signal Forms', async () => {
    const { host, el } = await render(Host);
    const [first, second] = [
      ...el.querySelectorAll('input[type="checkbox"]'),
    ] as HTMLInputElement[];
    expect(first!.checked).toBe(false);
    expect(second!.checked).toBe(true);

    first!.click();
    second!.click();
    await flush();

    expect(host.agree.value).toBe(true);
    expect(host.termsModel().accepted).toBe(false);
  });
});

/** `withMuiFormErrors` as plain providers (it is a `provideMui` feature). */
function withMuiFormErrorsProviders(config: Parameters<typeof withMuiFormErrors>[0]) {
  return provideMui(withMuiFormErrors(config));
}

describe('messages for unknown errors', () => {
  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<test-text-field [formControl]="control" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly control = new FormControl('x', () => ({ taken: true }));
  }

  it('show the error key when no message is configured', async () => {
    const { el } = await render(Host);
    await blur(el);
    expect(helperText(el)).toBe('taken');
  });
});

describe('a control without a value model', () => {
  @Component({
    selector: 'test-broken',
    template: '',
    hostDirectives: [MuiFormControlBinding],
    providers: [provideMuiValueHost(() => Broken)],
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Broken {}

  @Component({
    imports: [Broken, ReactiveFormsModule],
    template: `<test-broken [formControl]="control" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Host {
    readonly control = new FormControl('x');
  }

  it('reports a clear error', () => {
    TestBed.configureTestingModule({
      providers: [provideMui()],
      // The view failed in its first render; Angular cannot tear it down cleanly.
      teardown: { destroyAfterEach: true, rethrowErrors: false },
    });
    const fixture = TestBed.createComponent(Host);
    expect(() => fixture.detectChanges()).toThrow(/neither a `value` nor a `checked` model/);
  });
});

describe('review fixes: forms', () => {
  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<test-text-field [formControl]="current()" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class Swapping {
    readonly first = new FormControl('a', Validators.required);
    readonly second = new FormControl('b', Validators.required);
    readonly current = signal(this.first);
  }

  it('follows the status of a new control after [formControl] is swapped', async () => {
    const { host, el } = await render(Swapping);
    host.current.set(host.second);
    await settle();
    expect(input(el).value).toBe('b');

    host.second.setValue('');
    host.second.markAsTouched();
    await settle();

    expect(hasError(el)).toBe(true);
  });

  @Component({
    imports: [TestTextField, ReactiveFormsModule],
    template: `<test-text-field [formControl]="control" [error]="false" />`,
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class ErrorOff {
    readonly control = new FormControl('', Validators.required);
  }

  it('[error]="false" also hides the error message', async () => {
    const { el } = await render(ErrorOff);
    await blur(el);
    expect(hasError(el)).toBe(false);
    expect(helperText(el)).toBeUndefined();
  });
});

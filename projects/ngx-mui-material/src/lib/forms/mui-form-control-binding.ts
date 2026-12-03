import {
  DestroyRef,
  Directive,
  Injector,
  computed,
  effect,
  inject,
  isSignal,
  signal,
  untracked,
  type ModelSignal,
  type Signal,
} from '@angular/core';
import type { Subscription } from 'rxjs';
import {
  FormGroupDirective,
  type AbstractControl,
  NgControl,
  NgForm,
  Validators,
  type ControlValueAccessor,
  type ValidationErrors,
  type ValidatorFn,
} from '@angular/forms';
import type { MuiParseError } from './parse-errors';
import { MUI_VALUE_HOST, type MuiValueHost } from './value-host';

/** State of the Reactive / template-driven control bound to the element. */
export interface MuiControlStatus {
  readonly invalid: boolean;
  readonly touched: boolean;
  readonly dirty: boolean;
  readonly pending: boolean;
  readonly required: boolean;
  readonly submitted: boolean;
  readonly errors: ValidationErrors | null;
}

/**
 * Connects a form control component to Reactive and template-driven forms (`formControl`,
 * `formControlName`, `ngModel`) without any attribute in the user's template. Controls add it as a
 * host directive together with {@link provideMuiValueHost}. Signal Forms (`[formField]`) bind the
 * component directly through `FormValueControl` / `FormCheckboxControl`; this directive then stays
 * out of the way (ADR 0005).
 *
 * - The value lives in the control's `value` (or `checked`) `model()`: written by the form, read on
 *   every change; `[(value)]` without a form keeps working.
 * - The control's `touch` output marks the form control touched.
 * - {@link status} exposes the form control's state as a signal for error display.
 *
 * @example
 * ```ts
 * @Component({
 *   selector: 'mui-rating',
 *   hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
 *   providers: [provideMuiValueHost(() => MuiRating)],
 *   …
 * })
 * export class MuiRating implements FormValueControl<number | null> { … }
 * ```
 */
@Directive({})
export class MuiFormControlBinding implements ControlValueAccessor {
  private readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly form =
    inject(FormGroupDirective, { optional: true }) ?? inject(NgForm, { optional: true });

  private readonly disabledByForm = signal(false);
  private readonly version = signal(0);
  private writing = false;
  private destroyed = false;
  private connected: AbstractControl | null = null;
  private connection: Subscription | undefined;
  private valueSubscribed = false;
  private touchSubscribed = false;
  private parseErrors: Signal<readonly MuiParseError[]> | undefined;
  private readonly parseValidator: ValidatorFn = () => {
    const errors = untracked(() => this.parseErrors?.() ?? []);
    return errors.length ? Object.fromEntries(errors.map((error) => [error.kind, error])) : null;
  };
  private onChange: (value: unknown) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  /** Whether the bound form control is disabled. */
  readonly formDisabled = this.disabledByForm.asReadonly();

  /** State of the bound Reactive / template-driven control; `null` without one. */
  readonly status: Signal<MuiControlStatus | null> = computed(() => {
    this.version();
    const control = this.ownControl()?.control;
    if (!control) return null;
    return {
      invalid: control.invalid,
      touched: control.touched,
      dirty: control.dirty,
      pending: control.pending,
      required:
        control.hasValidator(Validators.required) || control.hasValidator(Validators.requiredTrue),
      submitted: this.form?.submitted ?? false,
      errors: control.errors,
    };
  });

  constructor() {
    // `[formField]` provides an NgControl that is not an NgControl subclass. Setting an accessor on it
    // would switch Signal Forms to their ControlValueAccessor path and drop FormValueControl.
    const own = this.ownControl();
    if (own) own.valueAccessor = this;
    const submit = this.form?.ngSubmit.subscribe(() => this.refresh());
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      submit?.unsubscribe();
      this.connection?.unsubscribe();
    });
  }

  /**
   * Makes the errors of `errors` errors of the bound Reactive / template-driven control, next to
   * its validators. Does nothing for `[formField]`.
   *
   * @returns whether such a control is bound.
   * @internal
   */
  setParseErrors(errors: Signal<readonly MuiParseError[]>): boolean {
    if (!this.ownControl()) return false;
    this.parseErrors = errors;
    effect(
      () => {
        errors();
        const control = this.connected;
        if (!control) return;
        untracked(() => control.updateValueAndValidity({ emitEvent: false }));
        this.refresh();
      },
      { injector: this.injector },
    );
    return true;
  }

  /** @internal ControlValueAccessor */
  writeValue(value: unknown): void {
    this.writing = true;
    try {
      this.model().set(value);
    } finally {
      this.writing = false;
    }
  }

  /** @internal ControlValueAccessor */
  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
    // Also after `[formControl]` switches to another control: follow the new one's events.
    queueMicrotask(() => this.connect());
    // Angular registers a no-op again while destroying the control: subscribe only once.
    if (this.valueSubscribed) return;
    const model = this.findModel();
    // A misconfigured control already failed in writeValue(); teardown must not fail again.
    if (!model) return;
    this.valueSubscribed = true;
    const subscription = model.subscribe((value) => {
      if (!this.writing) this.onChange(value);
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  /** @internal ControlValueAccessor */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
    if (this.touchSubscribed) return;
    this.touchSubscribed = true;
    const subscription = this.host().touch?.subscribe(() => this.onTouched());
    this.destroyRef.onDestroy(() => subscription?.unsubscribe());
  }

  /** @internal ControlValueAccessor */
  setDisabledState(disabled: boolean): void {
    this.disabledByForm.set(disabled);
  }

  private ownControl(): NgControl | null {
    return this.ngControl instanceof NgControl ? this.ngControl : null;
  }

  /** The control component, read lazily: it is created after its host directives. */
  private host(): MuiValueHost {
    return this.injector.get(MUI_VALUE_HOST);
  }

  private findModel(): ModelSignal<unknown> | undefined {
    const host = this.host();
    return (isSignal(host.checked) ? host.checked : host.value) as ModelSignal<unknown> | undefined;
  }

  private model(): ModelSignal<unknown> {
    const model = this.findModel();
    if (!model) {
      throw new Error(
        'MuiFormControlBinding: the control has neither a `value` nor a `checked` model.',
      );
    }
    return model;
  }

  /**
   * Subscribes to the events of the current form control, replacing the previous subscription.
   * Runs in a microtask: `formControlName` assigns its control only after registration.
   */
  private connect(): void {
    if (this.destroyed) return;
    const control = this.ownControl()?.control ?? null;
    if (control !== this.connected) {
      this.connection?.unsubscribe();
      this.connected?.removeValidators(this.parseValidator);
      this.connected = control;
      if (this.parseErrors) control?.addValidators(this.parseValidator);
      this.connection = control?.events.subscribe(() => this.refresh());
    }
    this.refresh();
  }

  private refresh(): void {
    this.version.update((version) => version + 1);
  }
}

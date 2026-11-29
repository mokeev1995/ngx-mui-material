import type { Type, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { FormControl } from '@angular/forms';
import { provideMuiTesting } from 'ngx-mui-material/testing';
import { flush, settle } from './act';

/**
 * Host components a control spec declares once (templates must be static under AOT). Each binds
 * the control in one way:
 * - `plain`: `<x [(value)]="value" />` (or `[(checked)]`);
 * - `reactive`: `<x [formControl]="control" />`, the control with a required validator;
 * - `ngModel`: `<x [(ngModel)]="value" name="value" />`;
 * - `signalForms`: `<x [formField]="form.field" />`, the field required.
 */
interface FormControlHosts<V> {
  readonly plain: Type<{ readonly value: WritableSignal<V> }>;
  readonly reactive: Type<{ readonly control: FormControl<V> }>;
  readonly ngModel: Type<{ value: V }>;
  readonly signalForms: Type<{ readonly model: WritableSignal<{ field: V }> }>;
}

/** Configuration of {@link describeFormControlContract}. */
export interface FormControlContract<V> {
  /** Name in the test titles. */
  readonly name: string;
  readonly hosts: FormControlHosts<V>;
  /** Two non-empty values: the first is the initial one of every host. */
  readonly values: readonly [V, V];
  /** The value that fails the required validator. */
  readonly empty: V;
  /** Reads the value the MUI control shows. */
  read(el: HTMLElement): V;
  /** Changes the value as a user would. */
  write(el: HTMLElement, value: V): void | Promise<void>;
  /** Leaves the control as a user would. */
  blur(el: HTMLElement): void | Promise<void>;
  /** Whether the MUI control is disabled. */
  isDisabled(el: HTMLElement): boolean;
  /** Whether the MUI control shows an error (omit for controls without error display). */
  hasError?(el: HTMLElement): boolean;
}

async function render<T>(type: Type<T>) {
  TestBed.configureTestingModule({ providers: [provideMuiTesting()] });
  const fixture = TestBed.createComponent(type);
  await settle(4);
  await settle();
  return { fixture, host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
}

/**
 * The form scenarios every control must pass (PLAN §1.6): `[(value)]` without forms, Reactive
 * Forms (value both ways, disable, reset, touched, error), template-driven forms, Signal Forms
 * (value both ways, error after touch), and no work after destroy.
 */
export function describeFormControlContract<V>(contract: FormControlContract<V>): void {
  const [initial, next] = contract.values;

  describe(`${contract.name} form contract`, () => {
    afterEach(() => TestBed.resetTestingModule());

    it('[(value)] without a form', async () => {
      const { host, el } = await render(contract.hosts.plain);
      expect(contract.read(el)).toEqual(initial);
      await contract.write(el, next);
      await flush();
      expect(host.value()).toEqual(next);
    });

    it('Reactive Forms: value both ways, disable, reset', async () => {
      const { host, el } = await render(contract.hosts.reactive);
      expect(contract.read(el)).toEqual(initial);

      await contract.write(el, next);
      await flush();
      expect(host.control.value).toEqual(next);

      host.control.setValue(initial);
      await flush();
      expect(contract.read(el)).toEqual(initial);

      host.control.disable();
      await flush();
      expect(contract.isDisabled(el)).toBe(true);

      host.control.enable();
      host.control.reset(next);
      await flush();
      expect(contract.isDisabled(el)).toBe(false);
      expect(contract.read(el)).toEqual(next);
    });

    it('Reactive Forms: touched on blur', async () => {
      const { host, el } = await render(contract.hosts.reactive);
      await contract.blur(el);
      await flush();
      expect(host.control.touched).toBe(true);
    });

    const hasError = contract.hasError;
    if (hasError) {
      it('Reactive Forms: error shown once touched', async () => {
        const { host, el } = await render(contract.hosts.reactive);
        host.control.setValue(contract.empty);
        await flush();
        expect(hasError(el)).toBe(false);

        await contract.blur(el);
        await flush();

        expect(hasError(el)).toBe(true);
      });

      it('Signal Forms: error shown once touched', async () => {
        const { host, el } = await render(contract.hosts.signalForms);
        host.model.set({ field: contract.empty });
        await flush();
        expect(hasError(el)).toBe(false);

        await contract.blur(el);
        await flush();

        expect(hasError(el)).toBe(true);
      });
    }

    it('template-driven forms: ngModel both ways', async () => {
      const { host, el } = await render(contract.hosts.ngModel);
      expect(contract.read(el)).toEqual(initial);
      await contract.write(el, next);
      await flush();
      expect(host.value).toEqual(next);
    });

    it('Signal Forms: value both ways', async () => {
      const { host, el } = await render(contract.hosts.signalForms);
      expect(contract.read(el)).toEqual(initial);

      await contract.write(el, next);
      await flush();
      expect(host.model().field).toEqual(next);

      host.model.set({ field: contract.empty });
      await flush();
      expect(contract.read(el)).toEqual(contract.empty);
    });

    it('stops following the form control after destroy', async () => {
      const { host, fixture } = await render(contract.hosts.reactive);
      fixture.destroy();
      expect(() => host.control.setValue(next)).not.toThrow();
    });
  });
}

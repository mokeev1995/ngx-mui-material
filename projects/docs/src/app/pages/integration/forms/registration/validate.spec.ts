import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type AsyncValidatorFn, FormsModule, NgForm, type ValidatorFn } from '@angular/forms';
import { Validate, ValidateAsync } from './validate';

const even: ValidatorFn = (control) => (Number(control.value) % 2 === 0 ? null : { even: true });

@Component({
  imports: [FormsModule, Validate, ValidateAsync],
  template: `<form #f="ngForm">
    <input name="n" [(ngModel)]="value" [docsValidate]="rule()" />
    <input name="async" [(ngModel)]="other" [docsValidateAsync]="free" />
  </form>`,
})
class Host {
  readonly value = 3;
  readonly other = 'a';
  readonly rule = signal<ValidatorFn>(even);
  readonly free: AsyncValidatorFn = async (control) =>
    control.value === 'taken' ? { taken: true } : null;
}

describe('Validate', () => {
  async function render() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    return fixture;
  }

  it('adds the validator function to an ngModel control', async () => {
    const fixture = await render();
    const form = fixture.debugElement.children[0]!.injector.get(NgForm);
    expect(form.controls['n']!.errors).toEqual({ even: true });
  });

  it('follows the function when it changes', async () => {
    const fixture = await render();
    fixture.componentInstance.rule.set(() => null);
    await fixture.whenStable();
    const form = fixture.debugElement.children[0]!.injector.get(NgForm);
    expect(form.controls['n']!.errors).toBeNull();
  });

  it('runs an asynchronous validator function', async () => {
    const fixture = await render();
    const form = fixture.debugElement.children[0]!.injector.get(NgForm);
    form.controls['async']!.setValue('taken');
    await fixture.whenStable();
    expect(form.controls['async']!.errors).toEqual({ taken: true });
  });
});

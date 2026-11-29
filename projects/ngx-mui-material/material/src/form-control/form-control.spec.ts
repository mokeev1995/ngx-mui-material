import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiFormHelperText } from '../form-helper-text/form-helper-text';
import { MuiInput } from '../input/input';
import { MuiInputLabel } from '../input-label/input-label';
import { MuiFormControl } from './form-control';

describeWrapperContract({
  wrapper: MuiFormControl,
  root: '.MuiFormControl-root',
  inputs: {
    fullWidth: [true, false],
    margin: ['dense', 'normal'],
    size: ['small', 'medium'],
    variant: ['filled', 'standard'],
  },
  content: 'Content',
});

@Component({
  imports: [MuiFormControl, MuiInputLabel, MuiInput, MuiFormHelperText],
  template: `
    <mui-form-control [error]="error()" [disabled]="disabled()" [required]="required()">
      <mui-input-label htmlFor="email">Email</mui-input-label>
      <mui-input id="email" [(value)]="value" />
      <mui-form-helper-text>We never share it.</mui-form-helper-text>
    </mui-form-control>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Nested {
  readonly error = signal(false);
  readonly disabled = signal(false);
  readonly required = signal(false);
  readonly value = signal('');
}

describe('MuiFormControl', () => {
  it('passes error, disabled and required to the nested label, input and helper text', async () => {
    const { el, host, fixture } = await renderHost(Nested);
    const state = () => ({
      label: el.querySelector('label'),
      helper: el.querySelector('.MuiFormHelperText-root'),
      input: el.querySelector('input'),
    });
    expect(state().label?.classList.contains('Mui-error')).toBe(false);

    host.error.set(true);
    host.required.set(true);
    fixture.detectChanges();
    await flush();
    expect(state().label?.classList.contains('Mui-error')).toBe(true);
    expect(state().helper?.classList.contains('Mui-error')).toBe(true);
    expect(state().label?.textContent).toContain('*');

    host.disabled.set(true);
    fixture.detectChanges();
    await flush();
    expect(state().input?.disabled).toBe(true);
    expect(state().label?.classList.contains('Mui-disabled')).toBe(true);
  });

  it('shrinks the label once the nested input has a value', async () => {
    const { el, host } = await renderHost(Nested);
    expect(el.querySelector('label')?.getAttribute('data-shrink')).toBe('false');
    host.value.set('a@b.c');
    await flush();
    expect(el.querySelector('label')?.getAttribute('data-shrink')).toBe('true');
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiFormControlLabel } from '../form-control-label/form-control-label';
import { MuiRadio } from './radio';

describeWrapperContract({
  wrapper: MuiRadio,
  root: '.MuiRadio-root',
  domTarget: 'input',
  inputs: {
    color: ['secondary', 'primary'],
    size: ['small', 'medium'],
    checked: [true, false],
    value: ['a', 'b'],
  },
});

@Component({
  imports: [MuiRadio, MuiFormControlLabel],
  template: `<mui-form-control-label label="Option A">
    <mui-radio value="a" [checked]="checked()" />
  </mui-form-control-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelled {
  readonly checked = signal(false);
}

describe('MuiRadio', () => {
  it('renders a radio input with the given value inside a form control label', async () => {
    const { el, host } = await renderHost(Labelled);
    const input = el.querySelector<HTMLInputElement>('input[type="radio"]')!;
    expect(input.value).toBe('a');
    expect(el.textContent).toContain('Option A');
    host.checked.set(true);
    await flush();
    expect(input.checked).toBe(true);
  });
});

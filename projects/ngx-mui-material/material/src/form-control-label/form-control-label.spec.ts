import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiCheckbox } from '../checkbox/checkbox';
import { MuiSwitch } from '../switch/switch';
import { MuiFormControlLabel } from './form-control-label';

describeWrapperContract({
  wrapper: MuiFormControlLabel,
  root: '.MuiFormControlLabel-root',
  inputs: {
    label: ['One', 'Two'],
    labelPlacement: ['start', 'end'],
    disableTypography: [true, false],
    required: [true, false],
  },
  noClick: true,
});

@Component({
  imports: [MuiFormControlLabel, MuiCheckbox],
  template: `<mui-form-control-label label="Remember me" [labelPlacement]="placement()">
    <mui-checkbox [(checked)]="checked" />
  </mui-form-control-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithCheckbox {
  readonly checked = signal(false);
  readonly placement = signal<'end' | 'start'>('end');
}

@Component({
  imports: [MuiFormControlLabel, MuiSwitch],
  template: `<mui-form-control-label label="Wi-Fi"
    ><mui-switch [(checked)]="on"
  /></mui-form-control-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithSwitch {
  readonly on = signal(true);
}

describe('MuiFormControlLabel', () => {
  it('renders the nested checkbox as its control and keeps its model in sync', async () => {
    const { el, host } = await renderHost(WithCheckbox);
    const input = el.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
    expect(el.querySelector('.MuiFormControlLabel-root')).not.toBeNull();
    expect(input.checked).toBe(false);
    input.click();
    await flush();
    expect(host.checked()).toBe(true);
    host.checked.set(false);
    await flush();
    expect(input.checked).toBe(false);
  });

  it('moves the label to the start', async () => {
    const { el, host } = await renderHost(WithCheckbox);
    host.placement.set('start');
    await flush();
    expect(el.querySelector('.MuiFormControlLabel-labelPlacementStart')).not.toBeNull();
  });

  it('works with a switch', async () => {
    const { el } = await renderHost(WithSwitch);
    expect(el.querySelector<HTMLInputElement>('input')!.checked).toBe(true);
    expect(el.textContent).toContain('Wi-Fi');
  });
});

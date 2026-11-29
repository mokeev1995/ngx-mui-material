import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiInputLabel } from './input-label';

describeWrapperContract({
  wrapper: MuiInputLabel,
  root: '.MuiInputLabel-root',
  inputs: { shrink: [true, false], size: ['small', 'normal'], variant: ['filled', 'outlined'] },
  content: 'Content',
});

@Component({
  imports: [MuiInputLabel],
  template: `<mui-input-label htmlFor="field">Name</mui-input-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelling {}

describe('MuiInputLabel', () => {
  it('sets the native for attribute of the label (htmlFor)', async () => {
    const { el } = await renderHost(Labelling);
    expect(el.querySelector('label')?.getAttribute('for')).toBe('field');
  });
});

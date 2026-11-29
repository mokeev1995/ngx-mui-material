import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiFormLabel } from './form-label';

describeWrapperContract({
  wrapper: MuiFormLabel,
  root: '.MuiFormLabel-root',
  inputs: { required: [true, false], error: [true, false], color: ['secondary', 'primary'] },
  content: 'Content',
});

@Component({
  imports: [MuiFormLabel],
  template: `<mui-form-label htmlFor="field">Name</mui-form-label>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Labelling {}

describe('MuiFormLabel', () => {
  it('sets the native for attribute of the label (htmlFor)', async () => {
    const { el } = await renderHost(Labelling);
    expect(el.querySelector('label')?.getAttribute('for')).toBe('field');
  });
});

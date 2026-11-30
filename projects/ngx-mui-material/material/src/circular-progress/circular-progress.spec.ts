import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiCircularProgress } from './circular-progress';

describeWrapperContract({
  wrapper: MuiCircularProgress,
  root: '.MuiCircularProgress-root',
  inputs: {
    color: ['primary', 'secondary'],
    size: [20, 40],
    variant: ['indeterminate', 'determinate'],
  },
});

describe('MuiCircularProgress', () => {
  it('is a progressbar that reports the value when determinate', async () => {
    const { host } = await renderWrapper(MuiCircularProgress, {
      inputs: { variant: 'determinate', value: 40 },
    });
    const bar = host.querySelector('.MuiCircularProgress-root');
    expect(bar?.getAttribute('role')).toBe('progressbar');
    expect(bar?.getAttribute('aria-valuenow')).toBe('40');
  });

  it('has no value when indeterminate', async () => {
    const { host } = await renderWrapper(MuiCircularProgress);
    expect(host.querySelector('.MuiCircularProgress-root')?.hasAttribute('aria-valuenow')).toBe(
      false,
    );
  });
});

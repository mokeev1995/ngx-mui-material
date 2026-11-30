import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiLinearProgress } from './linear-progress';

describeWrapperContract({
  wrapper: MuiLinearProgress,
  root: '.MuiLinearProgress-root',
  inputs: {
    color: ['primary', 'secondary'],
    variant: ['indeterminate', 'determinate'],
  },
});

describe('MuiLinearProgress', () => {
  it('is a progressbar that reports the value when determinate', async () => {
    const { host } = await renderWrapper(MuiLinearProgress, {
      inputs: { variant: 'determinate', value: 70 },
    });
    const bar = host.querySelector('.MuiLinearProgress-root');
    expect(bar?.getAttribute('role')).toBe('progressbar');
    expect(bar?.getAttribute('aria-valuenow')).toBe('70');
  });

  it('draws the buffer bar for the buffer variant', async () => {
    const { host } = await renderWrapper(MuiLinearProgress, {
      inputs: { variant: 'buffer', value: 30, valueBuffer: 60 },
    });
    expect(host.querySelector('.MuiLinearProgress-bar2')).not.toBeNull();
  });
});

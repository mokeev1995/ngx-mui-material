import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiSkeleton } from './skeleton';

describeWrapperContract({
  wrapper: MuiSkeleton,
  root: '.MuiSkeleton-root',
  inputs: {
    variant: ['text', 'circular'],
    animation: ['pulse', 'wave'],
  },
});

describe('MuiSkeleton', () => {
  it('takes the size of its content when it has children', async () => {
    const { host } = await renderWrapper(MuiSkeleton, { content: 'Hidden size' });
    expect(host.querySelector('.MuiSkeleton-withChildren')).not.toBeNull();
  });

  it('has no animation class without animation', async () => {
    const { host } = await renderWrapper(MuiSkeleton, { inputs: { animation: false } });
    expect(host.querySelector('.MuiSkeleton-pulse')).toBeNull();
    expect(host.querySelector('.MuiSkeleton-wave')).toBeNull();
  });
});

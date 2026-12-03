import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiStack } from './stack';

describeWrapperContract({
  wrapper: MuiStack,
  root: '.MuiStack-root',
  inputs: {
    direction: ['row', 'column'],
    spacing: [1, 2],
    useFlexGap: [true, false],
  },
  content: 'Content',
});

describe('MuiStack', () => {
  it('uses the flex gap by default: projected items are not direct children of the root, so margins would not apply', async () => {
    const { instance } = await renderWrapper(MuiStack, {});
    expect(instance.react.props?.()['useFlexGap']).toBe(true);
  });

  it('lets the flex gap be turned off', async () => {
    const { instance, setInput } = await renderWrapper(MuiStack, {});
    await setInput('useFlexGap', false);
    expect(instance.react.props?.()['useFlexGap']).toBe(false);
  });
});

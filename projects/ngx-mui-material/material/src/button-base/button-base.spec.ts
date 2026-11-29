import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiButtonBase } from './button-base';

describeWrapperContract({
  wrapper: MuiButtonBase,
  root: '.MuiButtonBase-root',
  inputs: {
    disabled: [false, true],
    centerRipple: [false, true],
    focusVisibleClassName: ['one', 'two'],
  },
  content: 'Content',
});

describe('MuiButtonBase', () => {
  it('renders an unstyled native button that can be disabled', async () => {
    const { host } = await renderWrapper(MuiButtonBase, {
      inputs: { disabled: true },
      content: 'Base',
    });
    const button = host.querySelector('.MuiButtonBase-root') as HTMLButtonElement;
    expect(button.tagName).toBe('BUTTON');
    expect(button.type).toBe('button');
    expect(button.disabled).toBe(true);
    expect(button.textContent).toBe('Base');
  });
});

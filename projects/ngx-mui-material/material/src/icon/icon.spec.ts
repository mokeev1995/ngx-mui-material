import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiIcon } from './icon';

describeWrapperContract({
  wrapper: MuiIcon,
  root: '.MuiIcon-root',
  inputs: {
    color: ['primary', 'error'],
    fontSize: ['small', 'large'],
  },
  content: 'star',
});

describe('MuiIcon', () => {
  it('renders the ligature name as text and hides it from assistive technology', async () => {
    const { host } = await renderWrapper(MuiIcon, { content: 'add_circle' });
    const icon = host.querySelector('.MuiIcon-root') as HTMLElement;
    expect(icon.textContent).toBe('add_circle');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });
});

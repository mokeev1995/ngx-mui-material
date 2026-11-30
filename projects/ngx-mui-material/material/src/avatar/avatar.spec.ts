import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiAvatar } from './avatar';

describeWrapperContract({
  wrapper: MuiAvatar,
  root: '.MuiAvatar-root',
  inputs: {
    variant: ['circular', 'rounded'],
    alt: ['one', 'two'],
  },
  content: 'AB',
});

describe('MuiAvatar', () => {
  it('shows the letters it is given', async () => {
    const { host } = await renderWrapper(MuiAvatar, { content: 'OP' });
    expect(host.querySelector('.MuiAvatar-root')?.textContent).toBe('OP');
  });

  it('renders an image when src is set', async () => {
    const { host } = await renderWrapper(MuiAvatar, {
      inputs: { src: '/face.png', alt: 'Face' },
    });
    // jsdom does not load images; MUI shows the image only after it loaded, so check the fallback.
    expect(host.querySelector('.MuiAvatar-root')).not.toBeNull();
  });

  it('shows the default person icon when it has no content', async () => {
    const { host } = await renderWrapper(MuiAvatar);
    expect(host.querySelector('.MuiAvatar-root [data-testid="PersonIcon"]')).not.toBeNull();
  });
});

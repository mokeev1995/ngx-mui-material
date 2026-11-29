import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiBadge } from './badge';

describeWrapperContract({
  wrapper: MuiBadge,
  root: '.MuiBadge-root',
  inputs: {
    color: ['primary', 'secondary'],
    variant: ['standard', 'dot'],
    max: [99, 999],
  },
  content: 'Inbox',
});

describe('MuiBadge', () => {
  it('shows the badge content next to the projected element', async () => {
    const { host } = await renderWrapper(MuiBadge, {
      inputs: { badgeContent: 4 },
      content: 'Mail',
    });
    expect(host.querySelector('.MuiBadge-badge')?.textContent).toBe('4');
    expect(host.querySelector('.MuiBadge-root')?.textContent).toContain('Mail');
  });

  it('caps the number at max', async () => {
    const { host } = await renderWrapper(MuiBadge, {
      inputs: { badgeContent: 120, max: 99 },
      content: 'Mail',
    });
    expect(host.querySelector('.MuiBadge-badge')?.textContent).toBe('99+');
  });

  it('hides a zero badge', async () => {
    const { host } = await renderWrapper(MuiBadge, {
      inputs: { badgeContent: 0 },
      content: 'Mail',
    });
    expect(host.querySelector('.MuiBadge-invisible')).not.toBeNull();
  });

  it('shows a zero badge with showZero', async () => {
    const { host } = await renderWrapper(MuiBadge, {
      inputs: { badgeContent: 0, showZero: true },
      content: 'Mail',
    });
    expect(host.querySelector('.MuiBadge-invisible')).toBeNull();
  });
});

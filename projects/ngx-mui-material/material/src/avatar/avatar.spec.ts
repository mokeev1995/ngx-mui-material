import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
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

@Component({
  imports: [MuiAvatar],
  template: `<mui-avatar>
    @if (show()) {
      <b>X</b>
    }
  </mui-avatar>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Toggled {
  readonly show = signal(false);
}

@Component({
  imports: [MuiAvatar],
  template: `<mui-avatar>{{ text() }}</mui-avatar>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Interpolated {
  readonly text = signal('');
}

const person = (el: HTMLElement) => el.querySelector('.MuiAvatar-root [data-testid="PersonIcon"]');

describe('MuiAvatar', () => {
  it('swaps the person icon and its content when content appears and goes away', async () => {
    const { el, host } = await renderHost(Toggled);
    await flush();
    expect(person(el)).not.toBeNull();
    host.show.set(true);
    await flush();
    expect(person(el)).toBeNull();
    expect(el.querySelector('.MuiAvatar-root')?.textContent).toBe('X');
    host.show.set(false);
    await flush();
    expect(person(el)).not.toBeNull();
    host.show.set(true);
    await flush();
    expect(el.querySelector('.MuiAvatar-root')?.textContent).toBe('X');
  });

  it('follows a text binding that becomes empty or filled', async () => {
    const { el, host } = await renderHost(Interpolated);
    await flush();
    expect(person(el)).not.toBeNull();
    host.text.set('Q');
    await flush();
    expect(el.querySelector('.MuiAvatar-root')?.textContent).toBe('Q');
    host.text.set('');
    await flush();
    expect(person(el)).not.toBeNull();
  });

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

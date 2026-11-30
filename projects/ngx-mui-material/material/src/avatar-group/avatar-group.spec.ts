import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiAvatar } from '../avatar/avatar';
import { MuiAvatarGroup } from './avatar-group';

describeWrapperContract({
  wrapper: MuiAvatarGroup,
  root: '.MuiAvatarGroup-root',
  inputs: {
    max: [3, 4],
    spacing: ['small', 'medium'],
    variant: ['circular', 'rounded'],
  },
});

@Component({
  imports: [MuiAvatarGroup, MuiAvatar],
  template: `<mui-avatar-group [max]="max()" [total]="total()">
    <mui-avatar>A</mui-avatar>
    <mui-avatar>B</mui-avatar>
    @if (third()) {
      <mui-avatar>C</mui-avatar>
    }
    <mui-avatar>D</mui-avatar>
  </mui-avatar-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Group {
  readonly max = signal(5);
  readonly total = signal<number | undefined>(undefined);
  readonly third = signal(false);
}

@Component({
  imports: [MuiAvatarGroup, MuiAvatar],
  template: `<mui-avatar-group
    ><mui-avatar [watchContent]="true">
      @if (show()) {
        Z
      }
    </mui-avatar></mui-avatar-group
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Empty {
  readonly show = signal(false);
}

const letters = (el: HTMLElement) =>
  Array.from(el.querySelectorAll('.MuiAvatar-root')).map((avatar) => avatar.textContent);

describe('MuiAvatarGroup', () => {
  it('stacks the avatars (MUI reverses them for the overlap)', async () => {
    const { el } = await renderHost(Group);
    expect(letters(el)).toEqual(['D', 'B', 'A']);
  });

  it('keeps the template order of an avatar that appears later', async () => {
    const { el, host } = await renderHost(Group);
    host.third.set(true);
    await flush();
    expect(letters(el)).toEqual(['D', 'C', 'B', 'A']);
  });

  it('shows how many avatars did not fit', async () => {
    const { el, host } = await renderHost(Group);
    host.max.set(3);
    host.third.set(true);
    await flush();
    expect(letters(el)).toEqual(['+2', 'B', 'A']);
  });

  it('counts the total given by the user', async () => {
    const { el, host } = await renderHost(Group);
    host.total.set(10);
    await flush();
    expect(el.querySelector('.MuiAvatarGroup-root > .MuiAvatar-root')?.textContent).toBe('+7');
  });

  it('shows the default person icon for an avatar without content', async () => {
    const { el, host } = await renderHost(Empty);
    await flush();
    expect(el.querySelector('.MuiAvatar-root [data-testid="PersonIcon"]')).not.toBeNull();
    host.show.set(true);
    await flush();
    expect(el.querySelector('.MuiAvatar-root')?.textContent?.trim()).toBe('Z');
  });
});

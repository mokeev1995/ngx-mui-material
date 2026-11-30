import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiDivider } from '../divider/divider';
import { MuiMenuItem } from '../menu-item/menu-item';
import { MuiMenu } from './menu';

describeWrapperContract({
  wrapper: MuiMenu,
  root: '.MuiMenu-root',
  required: { open: true, disablePortal: true, anchorEl: () => document.body },
  inputs: {
    variant: ['menu', 'selectedMenu'],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiMenu, MuiMenuItem, MuiDivider],
  template: `<mui-menu
    [open]="open()"
    [anchorEl]="anchor"
    [disablePortal]="true"
    (closed)="reasons.push($event)"
  >
    <mui-menu-item (click)="clicks.push('profile')">Profile</mui-menu-item>
    <mui-divider />
    <mui-menu-item (click)="clicks.push('logout')">Logout</mui-menu-item>
  </mui-menu>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly anchor = () => document.body;
  readonly clicks: string[] = [];
  readonly reasons: unknown[] = [];
}

const kinds = (list: Element) =>
  [...list.children].map((c) =>
    c.getAttribute('role') === 'menuitem'
      ? 'item'
      : c.classList.contains('MuiDivider-root')
        ? 'divider'
        : c.classList.contains('MuiListSubheader-root')
          ? 'subheader'
          : 'other',
  );

describe('MuiMenu', () => {
  it('lists its items and dividers in a popover while open', async () => {
    const { el } = await renderHost(Host);
    const list = el.querySelector('.MuiMenu-list');
    expect(kinds(list!)).toEqual(['item', 'divider', 'item']);
  });

  it('passes a click on an item to its (click)', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelectorAll<HTMLElement>('[role="menuitem"]')[1]!.click();
    expect(host.clicks).toEqual(['logout']);
  });

  it('emits closed with the reason on a backdrop click and follows [open]', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('.MuiBackdrop-root')!.click();
    await flush();
    expect(host.reasons).toEqual(['backdropClick']);
    host.open.set(false);
    await vi.waitFor(() => expect(el.querySelector('[role="menuitem"]')).toBeNull());
  });
});

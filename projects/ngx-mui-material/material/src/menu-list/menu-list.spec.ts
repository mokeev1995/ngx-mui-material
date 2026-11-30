import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiDivider } from '../divider/divider';
import { MuiListSubheader } from '../list-subheader/list-subheader';
import { MuiMenuItem } from '../menu-item/menu-item';
import { MuiMenuList } from './menu-list';

describeWrapperContract({
  wrapper: MuiMenuList,
  root: '.MuiList-root',
  inputs: {
    dense: [true, false],
    variant: ['menu', 'selectedMenu'],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiMenuList, MuiMenuItem, MuiDivider, MuiListSubheader],
  template: `<mui-menu-list id="list">
    <mui-list-subheader>Account</mui-list-subheader>
    <mui-menu-item value="profile" (click)="clicks.push('profile')">Profile</mui-menu-item>
    <mui-divider />
    <mui-menu-item value="logout" [disabled]="true">Logout</mui-menu-item>
  </mui-menu-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly clicks: string[] = [];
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

describe('MuiMenuList', () => {
  it('renders items, subheaders and dividers as one list, in template order', async () => {
    const { el } = await renderHost(Host);
    const list = el.querySelector('ul.MuiList-root');
    expect(list).not.toBeNull();
    expect(kinds(list!)).toEqual(['subheader', 'item', 'divider', 'item']);
    expect(el.querySelector('.Mui-disabled')?.textContent).toBe('Logout');
  });

  it('passes a click on an item to its (click)', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('[role="menuitem"]')!.click();
    expect(host.clicks).toEqual(['profile']);
  });
});

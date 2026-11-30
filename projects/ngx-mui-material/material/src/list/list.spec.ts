import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiDivider } from '../divider/divider';
import { MuiListItem } from '../list-item/list-item';
import { MuiListItemButton } from '../list-item-button/list-item-button';
import { MuiListItemText } from '../list-item-text/list-item-text';
import { MuiListSubheader } from '../list-subheader/list-subheader';
import { MuiList } from './list';

describeWrapperContract({
  wrapper: MuiList,
  root: '.MuiList-root',
  inputs: {
    dense: [true, false],
    disablePadding: [true, false],
  },
});

@Component({
  imports: [MuiList, MuiListItem, MuiListSubheader, MuiDivider, MuiListItemText],
  template: `<mui-list [dense]="dense()">
    <mui-list-subheader>Folders</mui-list-subheader>
    <mui-list-item><mui-list-item-text primary="Photos" secondary="Jan 9" /></mui-list-item>
    @if (more()) {
      <mui-list-item>Work</mui-list-item>
    }
    <mui-divider component="li" />
    <mui-list-item>Vacation</mui-list-item>
  </mui-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Basic {
  readonly dense = signal(false);
  readonly more = signal(false);
}

@Component({
  imports: [MuiList, MuiListItem, MuiListItemButton, MuiListItemText],
  template: `<mui-list component="nav">
    <mui-list-item [disablePadding]="true">
      <mui-list-item-button [selected]="true"
        ><mui-list-item-text primary="Inbox"
      /></mui-list-item-button>
    </mui-list-item>
    <mui-list-item-button (click)="clicks.set(clicks() + 1)">Drafts</mui-list-item-button>
  </mui-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Buttons {
  readonly clicks = signal(0);
}

@Component({
  imports: [MuiList, MuiListItem],
  template: `<mui-list>
    <mui-list-item>
      Parent
      <mui-list [dense]="true">
        <mui-list-item>Child</mui-list-item>
      </mui-list>
    </mui-list-item>
  </mui-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Nested {}

const rows = (el: HTMLElement) => Array.from(el.querySelectorAll('ul > li'));

describe('MuiList', () => {
  it('renders its items as direct children of the list (ul > li, no wrapper in between)', async () => {
    const { el } = await renderHost(Basic);
    await flush();
    expect(el.querySelectorAll('ul').length).toBe(1);
    expect(rows(el).map((li) => li.textContent)).toEqual([
      'Folders',
      'PhotosJan 9',
      '',
      'Vacation',
    ]);
    expect(el.querySelector('ul > li.MuiListSubheader-root')).not.toBeNull();
    expect(el.querySelector('ul > li.MuiDivider-root')).not.toBeNull();
  });

  it('keeps the template order of an item that appears later', async () => {
    const { el, host } = await renderHost(Basic);
    host.more.set(true);
    await flush();
    expect(rows(el).map((li) => li.textContent)).toEqual([
      'Folders',
      'PhotosJan 9',
      'Work',
      '',
      'Vacation',
    ]);
  });

  it('gives the items its dense setting (React context)', async () => {
    const { el, host } = await renderHost(Basic);
    host.dense.set(true);
    await flush();
    expect(el.querySelector('ul > li.MuiListItem-dense')).not.toBeNull();
  });

  it('keeps a list nested in an item inside that item', async () => {
    const { el } = await renderHost(Nested);
    await flush();
    expect(el.querySelectorAll('ul').length).toBe(2);
    const outer = el.querySelector('ul > li');
    expect(outer?.querySelector('ul > li')?.textContent).toBe('Child');
    expect(el.querySelectorAll('ul > li').length).toBe(2);
  });

  it('renders item buttons that handle clicks, inside an item or directly in a nav list', async () => {
    const { el, host } = await renderHost(Buttons);
    await flush();
    expect(el.querySelector('nav > .MuiListItemButton-root')).not.toBeNull();
    expect(el.querySelector('li .MuiListItemButton-root.Mui-selected')).not.toBeNull();
    el.querySelectorAll<HTMLElement>('.MuiListItemButton-root')[1]!.click();
    expect(host.clicks()).toBe(1);
  });
});

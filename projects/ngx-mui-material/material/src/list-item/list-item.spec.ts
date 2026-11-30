import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiList } from '../list/list';
import { MuiListItem } from './list-item';

describeWrapperContract({
  wrapper: MuiListItem,
  root: '.MuiListItem-root',
  content: 'Content',
  inputs: {
    alignItems: ['center', 'flex-start'],
    disableGutters: [true, false],
    disablePadding: [true, false],
    divider: [true, false],
    dense: [true, false],
  },
});

@Component({
  imports: [MuiList, MuiListItem],
  template: `<mui-list>
    <mui-list-item (click)="clicks.set(clicks() + 1)">
      <ng-template #secondaryAction
        ><button class="action" (click)="actions.set(actions() + 1)">Delete</button></ng-template
      >
      Item
    </mui-list-item>
  </mui-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithAction {
  readonly clicks = signal(0);
  readonly actions = signal(0);
}

describe('MuiListItem', () => {
  it('renders <ng-template #secondaryAction> at the end of the item', async () => {
    const { el } = await renderHost(WithAction);
    await flush();
    const item = el.querySelector('ul > li.MuiListItem-root');
    expect(
      item?.querySelector(':scope > .MuiListItemSecondaryAction-root .action')?.textContent,
    ).toBe('Delete');
  });

  it('hears a click on the item it is collected into, and a click on its action', async () => {
    const { el, host } = await renderHost(WithAction);
    await flush();
    el.querySelector<HTMLElement>('.action')!.click();
    expect(host.actions()).toBe(1);
    el.querySelector<HTMLElement>('ul > li.MuiListItem-root')!.click();
    expect(host.clicks()).toBeGreaterThanOrEqual(1);
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiTreeItem } from '../tree-item/tree-item';
import { MuiSimpleTreeView } from './simple-tree-view';

describeWrapperContract({
  wrapper: MuiSimpleTreeView,
  root: '.MuiSimpleTreeView-root',
  inputs: {
    checkboxSelection: [true, false],
    itemChildrenIndentation: [8, 24],
  },
});

@Component({
  imports: [MuiSimpleTreeView, MuiTreeItem],
  template: `
    <mui-simple-tree-view [(expandedItems)]="expanded" (itemClick)="clicked.push($event)">
      <mui-tree-item itemId="docs" label="Documents">
        <mui-tree-item itemId="cv" label="CV" />
        @if (more()) {
          <mui-tree-item itemId="letter" label="Letter" />
        }
      </mui-tree-item>
      <mui-tree-item itemId="pics" label="Pictures" />
    </mui-simple-tree-view>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TreeHost {
  readonly expanded = signal<string[]>(['docs']);
  readonly more = signal(false);
  readonly clicked: string[] = [];
}

const items = (el: HTMLElement) => Array.from(el.querySelectorAll('[role="treeitem"]'));

describe('MuiSimpleTreeView', () => {
  it('nests the items like the template: ul > li > ul[role=group] > li', async () => {
    const { el } = await renderHost(TreeHost);
    await settle();
    const root = el.querySelector('[role="tree"]')!;
    expect(root.tagName).toBe('UL');
    expect(items(el)).toHaveLength(3);
    const group = el.querySelector('[role="group"]')!;
    expect(group.closest('li')?.textContent).toContain('Documents');
    expect(group.querySelectorAll('[role="treeitem"]')).toHaveLength(1);
  });

  it('renders an item added later in the right place', async () => {
    const { host, el, fixture } = await renderHost(TreeHost);
    await settle();
    host.more.set(true);
    fixture.detectChanges();
    await settle();
    expect(el.querySelector('[role="group"]')!.querySelectorAll('[role="treeitem"]')).toHaveLength(
      2,
    );
  });

  it('writes [(expandedItems)] and emits (itemClick) when an item is clicked', async () => {
    const { host, el } = await renderHost(TreeHost);
    await settle();
    el.querySelectorAll<HTMLElement>('.MuiTreeItem-content')[2]!.click();
    await settle();
    expect(host.clicked).toEqual(['pics']);
    // "Pictures" has no children: its click leaves the expansion alone.
    expect(host.expanded()).toEqual(['docs']);
    el.querySelectorAll<HTMLElement>('.MuiTreeItem-content')[0]!.click();
    await settle();
    expect(host.expanded()).toEqual([]);
  });
});

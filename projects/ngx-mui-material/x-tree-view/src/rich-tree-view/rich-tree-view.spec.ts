import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost, renderWrapper } from '../../../test/render';
import { injectTreeViewApiRef } from '../tree-view-api-ref/tree-view-api-ref';
import { MuiRichTreeView } from './rich-tree-view';

const items = [
  { id: 'docs', label: 'Documents', children: [{ id: 'cv', label: 'CV' }] },
  { id: 'pics', label: 'Pictures' },
];

describeWrapperContract({
  wrapper: MuiRichTreeView,
  root: '.MuiRichTreeView-root',
  required: { items },
  inputs: {
    items: [items, [{ id: 'one', label: 'One' }]],
    checkboxSelection: [true, false],
    itemChildrenIndentation: [8, 24],
  },
});

@Component({
  imports: [MuiRichTreeView],
  template: `
    <mui-rich-tree-view
      [items]="items"
      [(expandedItems)]="expanded"
      [(selectedItems)]="selected"
      [apiRef]="tree.apiRef"
      (itemClick)="clicked.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TreeHost {
  readonly items = items;
  readonly expanded = signal<string[]>([]);
  readonly selected = signal<string | null>(null);
  readonly clicked: string[] = [];
  readonly tree = injectTreeViewApiRef();
}

@Component({
  imports: [MuiRichTreeView],
  template: `
    <mui-rich-tree-view
      [items]="items"
      [isItemEditable]="true"
      (itemLabelChange)="renamed.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class EditableHost {
  readonly items = items;
  readonly renamed: { itemId: string; label: string }[] = [];
}

const labels = (el: HTMLElement) =>
  Array.from(el.querySelectorAll('[role="treeitem"]')).map((item) => item.id);

describe('MuiRichTreeView', () => {
  it('renders the items as data, the children of a collapsed item are not rendered', async () => {
    const { el } = await renderHost(TreeHost);
    await settle();
    expect(el.querySelectorAll('[role="treeitem"]')).toHaveLength(2);
    expect(el.textContent).toContain('Documents');
    expect(el.textContent).not.toContain('CV');
  });

  it('shows the children of the items in [(expandedItems)]', async () => {
    const { host, el, fixture } = await renderHost(TreeHost);
    host.expanded.set(['docs']);
    fixture.detectChanges();
    await settle();
    expect(labels(el)).toHaveLength(3);
    expect(el.textContent).toContain('CV');
  });

  it('writes [(expandedItems)] and [(selectedItems)] when the user clicks an item', async () => {
    const { host, el } = await renderHost(TreeHost);
    await settle();
    el.querySelector<HTMLElement>('[role="treeitem"] .MuiTreeItem-content')!.click();
    await settle();
    expect(host.expanded()).toEqual(['docs']);
    expect(host.selected()).toBe('docs');
    expect(host.clicked).toEqual(['docs']);
  });

  // MUI X treats a defined `expandedItems` as controlled: an unbound tree must still open.
  it('reports changes without making an unbound tree controlled', async () => {
    const { instance } = await renderWrapper(MuiRichTreeView, { inputs: { items } });
    const props = () => instance.react.props() as Record<string, unknown>;
    expect(props()['expandedItems']).toBeUndefined();
    expect(props()['selectedItems']).toBeUndefined();
  });

  it('fills the api ref: items can be read and opened from code', async () => {
    const { host, el } = await renderHost(TreeHost);
    await settle();
    expect(host.tree.ready()).toBe(true);
    expect(host.tree.apiRef.current?.getItem?.('pics')).toEqual(items[1]);
    host.tree.apiRef.current?.setItemExpansion?.({ itemId: 'docs', shouldBeExpanded: true });
    await settle();
    expect(host.expanded()).toEqual(['docs']);
    expect(el.textContent).toContain('CV');
  });

  it('emits (itemLabelChange) with the item and the new label after editing', async () => {
    const { host, el } = await renderHost(EditableHost);
    await settle();
    const item = el.querySelector<HTMLElement>('[role="treeitem"]')!;
    item.focus();
    item.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await settle();
    const input = el.querySelector<HTMLInputElement>('input')!;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    setter.call(input, 'Papers');
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await settle();
    expect(host.renamed).toEqual([{ itemId: 'docs', label: 'Papers' }]);
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { settle } from '../../../test/act';
import { TestBed } from '@angular/core/testing';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiSimpleTreeView } from '../simple-tree-view/simple-tree-view';
import { MuiTreeItem } from './tree-item';

// A tree item renders only inside a tree view: the contract (a standalone render) does not apply.

@Component({
  imports: [MuiSimpleTreeView, MuiTreeItem],
  template: `
    <mui-simple-tree-view [expandedItems]="['a']">
      <mui-tree-item itemId="a" [label]="label()" [disabled]="disabled()">
        <mui-tree-item itemId="b" label="Inner" />
      </mui-tree-item>
    </mui-simple-tree-view>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ItemHost {
  readonly label = signal('Outer');
  readonly disabled = signal(false);
}

describe('MuiTreeItem', () => {
  it('shows the label and nests its child items', async () => {
    const { el } = await renderHost(ItemHost);
    await settle();
    const outer = el.querySelector('[role="treeitem"]')!;
    expect(outer.querySelector('.MuiTreeItem-label')?.textContent).toBe('Outer');
    expect(outer.querySelector('[role="group"] [role="treeitem"]')?.textContent).toContain('Inner');
  });

  it('follows [label] and [disabled]', async () => {
    const { host, el, fixture } = await renderHost(ItemHost);
    await settle();
    host.label.set('Renamed');
    host.disabled.set(true);
    fixture.detectChanges();
    await settle();
    const outer = el.querySelector('[role="treeitem"]')!;
    expect(outer.querySelector('.MuiTreeItem-label')?.textContent).toBe('Renamed');
    expect(outer.getAttribute('aria-disabled')).toBe('true');
  });

  it('throws a clear error outside a tree view', async () => {
    await expect(renderWrapper(MuiTreeItem, { inputs: { itemId: 'a' } })).rejects.toThrow(
      /inside <mui-simple-tree-view>/,
    );
    TestBed.resetTestingModule();
  });
});

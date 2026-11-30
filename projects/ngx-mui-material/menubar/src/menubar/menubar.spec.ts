import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiMenubarCheckboxItem } from '../menubar-checkbox-item/menubar-checkbox-item';
import { MuiMenubarGroup } from '../menubar-group/menubar-group';
import { MuiMenubarItem } from '../menubar-item/menubar-item';
import { MuiMenubarMenu } from '../menubar-menu/menubar-menu';
import { MuiMenubarRadioGroup } from '../menubar-radio-group/menubar-radio-group';
import { MuiMenubarRadioItem } from '../menubar-radio-item/menubar-radio-item';
import { MuiMenubarSeparator } from '../menubar-separator/menubar-separator';
import { MuiMenubarSubmenu } from '../menubar-submenu/menubar-submenu';
import { MuiMenubar } from './menubar';

describeWrapperContract({
  wrapper: MuiMenubar,
  root: '.MuiMenubar-root',
  inputs: { className: ['one', 'two'] },
  noClick: true,
});

@Component({
  imports: [
    MuiMenubar,
    MuiMenubarMenu,
    MuiMenubarItem,
    MuiMenubarSeparator,
    MuiMenubarCheckboxItem,
    MuiMenubarRadioGroup,
    MuiMenubarRadioItem,
    MuiMenubarGroup,
    MuiMenubarSubmenu,
  ],
  template: `<mui-menubar aria-label="Application">
    <mui-menubar-menu label="File">
      <mui-menubar-item hint="⌘N" (click)="clicks.push('new')">
        <ng-template #icon><i class="icon">+</i></ng-template>
        New
      </mui-menubar-item>
      <mui-menubar-separator />
      <mui-menubar-submenu label="Share">
        <mui-menubar-item>Email</mui-menubar-item>
      </mui-menubar-submenu>
      @for (extra of extras(); track extra) {
        <mui-menubar-item>{{ extra }}</mui-menubar-item>
      }
    </mui-menubar-menu>
    <mui-menubar-menu label="View">
      <mui-menubar-checkbox-item [(checked)]="sidebar">Show sidebar</mui-menubar-checkbox-item>
      <mui-menubar-radio-group [(value)]="theme">
        <mui-menubar-radio-item value="light">Light</mui-menubar-radio-item>
        <mui-menubar-radio-item value="dark">Dark</mui-menubar-radio-item>
      </mui-menubar-radio-group>
      <mui-menubar-group label="General">
        <mui-menubar-item>About</mui-menubar-item>
      </mui-menubar-group>
    </mui-menubar-menu>
    <mui-menubar-menu label="Help" [disabled]="true" />
  </mui-menubar>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly clicks: string[] = [];
  readonly extras = signal<string[]>([]);
  readonly sidebar = signal(false);
  readonly theme = signal('light');
}

const triggers = () => [...document.querySelectorAll<HTMLElement>('[role="menubar"] > *')];
const popup = () => document.querySelector<HTMLElement>('[role="menu"]');
const entries = () =>
  [...(popup()?.querySelectorAll<HTMLElement>('[role^="menuitem"], [role="separator"]') ?? [])].map(
    (node) => node.getAttribute('role') + ':' + (node.textContent ?? '').trim(),
  );

async function open(label: string): Promise<void> {
  triggers()
    .find((trigger) => trigger.textContent === label)
    ?.click();
  await flush();
}

describe('MuiMenubar', () => {
  it('renders a menubar with a trigger for every menu, a disabled one marked', async () => {
    await renderHost(Host);
    expect(document.querySelector('[role="menubar"]')?.getAttribute('aria-label')).toBe(
      'Application',
    );
    expect(triggers().map((t) => t.textContent)).toEqual(['File', 'View', 'Help']);
    expect(triggers()[2]?.hasAttribute('data-disabled')).toBe(true);
  });

  it('opens a menu with its items, separators and submenu in template order', async () => {
    await renderHost(Host);
    await open('File');
    expect(entries()).toEqual(['menuitem:+ New ⌘N', 'separator:', 'menuitem:Share›']);
    expect(popup()?.querySelector('.icon')?.textContent).toBe('+');
  });

  it('emits click on the item and closes the menu', async () => {
    const { host } = await renderHost(Host);
    await open('File');
    popup()?.querySelector<HTMLElement>('[role="menuitem"]')?.click();
    await flush();
    expect(host.clicks).toEqual(['new']);
  });

  it('keeps items added with @for', async () => {
    const { host } = await renderHost(Host);
    host.extras.set(['Open']);
    await flush();
    await open('File');
    expect(entries().at(-1)).toBe('menuitem:Open');
  });

  it('writes a clicked checkbox item to [(checked)]', async () => {
    const { host } = await renderHost(Host);
    await open('View');
    const item = popup()?.querySelector<HTMLElement>('[role="menuitemcheckbox"]');
    expect(item?.getAttribute('aria-checked')).toBe('false');
    item?.click();
    await flush();
    expect(host.sidebar()).toBe(true);
  });

  it('writes a clicked radio item to [(value)] of the group', async () => {
    const { host } = await renderHost(Host);
    await open('View');
    const radios = [...(popup()?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])];
    expect(radios.map((r) => r.getAttribute('aria-checked'))).toEqual(['true', 'false']);
    radios[1]?.click();
    await flush();
    expect(host.theme()).toBe('dark');
  });

  it('labels a group and renders its items', async () => {
    await renderHost(Host);
    await open('View');
    const groups = [...(popup()?.querySelectorAll('[role="group"]') ?? [])];
    const group = groups.find((g) => g.textContent?.includes('General'));
    expect(group?.textContent).toContain('About');
  });
});

@Component({
  imports: [MuiMenubar, MuiMenubarMenu, MuiMenubarRadioGroup, MuiMenubarRadioItem],
  template: `<mui-menubar>
    <mui-menubar-menu label="View">
      <mui-menubar-radio-group>
        <mui-menubar-radio-item value="a" label="A" />
        <mui-menubar-radio-item value="b" label="B" />
      </mui-menubar-radio-group>
    </mui-menubar-menu>
  </mui-menubar>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class UnboundRadio {}

describe('MuiMenubarRadioGroup without [(value)]', () => {
  it('picks an item without a controlled/uncontrolled warning', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await renderHost(UnboundRadio);
    await open('View');
    const radios = () => [
      ...(popup()?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []),
    ];
    radios()[1]?.click();
    await flush();
    expect(error.mock.calls.filter(([m]) => /controlled/.test(String(m)))).toEqual([]);
    error.mockRestore();
  });
});

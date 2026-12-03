import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, type CanActivateFn } from '@angular/router';
import { MuiBottomNavigation } from 'ngx-mui-material/material';
import { MuiBottomNavigationAction } from 'ngx-mui-material/material';
import {
  MuiButton,
  MuiFab,
  MuiIconButton,
  MuiLink,
  MuiListItemButton,
} from 'ngx-mui-material/material';
import { MuiTab, MuiTabs } from 'ngx-mui-material/material';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiRouterLink } from './router-link';

@Component({ template: 'page', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

const deny: CanActivateFn = () => false;

const routes = [
  { path: '', component: Page },
  { path: 'a', component: Page },
  { path: 'a/1', component: Page },
  { path: 'b', component: Page },
  { path: 'blocked', component: Page, canActivate: [deny] },
];

@Component({
  imports: [MuiButton, MuiRouterLink],
  template: `<mui-button
    id="target"
    [muiRouterLink]="commands()"
    [queryParams]="query()"
    [fragment]="fragment()"
    [replaceUrl]="replace()"
    [state]="state()"
    >Go</mui-button
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ButtonHost {
  readonly commands = signal<string | readonly unknown[] | null>('/a');
  readonly query = signal<Record<string, unknown> | undefined>(undefined);
  readonly fragment = signal<string | undefined>(undefined);
  readonly replace = signal(false);
  readonly state = signal<Record<string, unknown> | undefined>(undefined);
}

@Component({
  imports: [MuiIconButton, MuiFab, MuiLink, MuiListItemButton, MuiRouterLink],
  template: `
    <mui-icon-button id="icon" muiRouterLink="/a">i</mui-icon-button>
    <mui-fab id="fab" muiRouterLink="/a">f</mui-fab>
    <mui-link id="link" muiRouterLink="/a">l</mui-link>
    <mui-list-item-button id="item" muiRouterLink="/a">x</mui-list-item-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ManyHost {}

@Component({
  imports: [MuiTabs, MuiTab, MuiBottomNavigation, MuiBottomNavigationAction, MuiRouterLink],
  template: `
    <mui-tabs [value]="0">
      <mui-tab id="tab" label="A" muiRouterLink="/a" />
      <mui-tab label="B" muiRouterLink="/b" />
    </mui-tabs>
    <mui-bottom-navigation [value]="0">
      <mui-bottom-navigation-action id="nav" label="A" muiRouterLink="/a" />
    </mui-bottom-navigation>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CollectedHost {}

function setup() {
  return [provideRouter(routes)];
}

function anchor(el: HTMLElement, selector: string): HTMLAnchorElement {
  const found = el.querySelector(selector);
  if (!(found instanceof HTMLAnchorElement)) throw new Error(`No <a> for ${selector}.`);
  return found;
}

describe('MuiRouterLink', () => {
  it('renders an anchor with the href of the route', async () => {
    const { el } = await renderHost(ButtonHost, setup());
    expect(anchor(el, 'a').getAttribute('href')).toMatch(/\/a$/);
  });

  it('navigates through the router on a plain click', async () => {
    const { el } = await renderHost(ButtonHost, setup());
    anchor(el, 'a').click();
    await settle();
    expect(TestBed.inject(Router).url).toBe('/a');
  });

  it('leaves a Ctrl-click to the browser', async () => {
    const { el } = await renderHost(ButtonHost, setup());
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    anchor(el, 'a').dispatchEvent(event);
    await settle();
    expect(event.defaultPrevented).toBe(false);
    expect(TestBed.inject(Router).url).not.toBe('/a');
  });

  it('builds the URL from commands, query parameters and the fragment', async () => {
    const { el, host } = await renderHost(ButtonHost, setup());
    host.commands.set(['/a', 1]);
    host.query.set({ x: '1', y: ['p', 'q'] });
    host.fragment.set('top');
    await settle();
    expect(anchor(el, 'a').getAttribute('href')).toMatch(/\/a\/1\?x=1&y=p&y=q#top$/);
  });

  it('replaces the history entry and passes the state', async () => {
    const { el, host } = await renderHost(ButtonHost, setup());
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl');
    host.replace.set(true);
    host.state.set({ from: 'spec' });
    await settle();
    anchor(el, 'a').click();
    await settle();
    expect(navigate).toHaveBeenCalledWith(
      '/a',
      expect.objectContaining({ replaceUrl: true, state: { from: 'spec' } }),
    );
  });

  it('does not navigate when a guard cancels the navigation', async () => {
    const { el, host } = await renderHost(ButtonHost, setup());
    host.commands.set('/blocked');
    await settle();
    anchor(el, 'a').click();
    await settle();
    expect(TestBed.inject(Router).url).not.toBe('/blocked');
  });

  it('keeps the button a plain button without a link target', async () => {
    const { el, host } = await renderHost(ButtonHost, setup());
    host.commands.set(null);
    await settle();
    expect(el.querySelector('a')).toBeNull();
    expect(el.querySelector('button')).not.toBeNull();
  });

  it('works on icon button, fab, link and list item button', async () => {
    const { el } = await renderHost(ManyHost, setup());
    const hrefs = ['#icon', '#fab', '#link', '#item'].map((selector) =>
      el.querySelector(`a${selector}`)?.getAttribute('href'),
    );
    expect(hrefs.every((href) => href?.endsWith('/a'))).toBe(true);
  });

  it('works on collected children: tab and bottom navigation action', async () => {
    const { el } = await renderHost(CollectedHost, setup());
    const links = [...el.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links.filter((href) => href?.endsWith('/a')).length).toBe(2);
    expect(links.some((href) => href?.endsWith('/b'))).toBe(true);
  });
});

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { MuiListItemButton } from 'ngx-mui-material/material';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiRouterLink } from '../router-link/router-link';
import { MuiRouterLinkActive } from './router-link-active';

@Component({ template: 'page', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {}

const routes = [
  { path: 'a', component: Page },
  { path: 'a/1', component: Page },
  { path: 'b', component: Page },
];

@Component({
  imports: [MuiListItemButton, MuiRouterLink, MuiRouterLinkActive],
  template: `
    <mui-list-item-button
      id="current"
      muiRouterLink="/a"
      muiRouterLinkActive
      [ariaCurrentWhenActive]="current()"
      (isActiveChange)="changes.push($event)"
      >A</mui-list-item-button
    >
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CurrentHost {
  readonly current = signal<'page' | true | false>('page');
  readonly changes: boolean[] = [];
}

@Component({
  imports: [MuiListItemButton, MuiRouterLink, MuiRouterLinkActive],
  template: `
    <mui-list-item-button id="a" muiRouterLink="/a" muiRouterLinkActive="selected"
      >A</mui-list-item-button
    >
    <mui-list-item-button
      id="exact"
      muiRouterLink="/a"
      muiRouterLinkActive="selected"
      [muiRouterLinkActiveOptions]="{ exact: true }"
      >Exact</mui-list-item-button
    >
    <mui-list-item-button id="plain" muiRouterLink="/b" muiRouterLinkActive>B</mui-list-item-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

function root(el: HTMLElement, id: string): Element {
  const found = el.querySelector(`a#${id}`);
  if (!found) throw new Error(`No link in #${id}.`);
  return found;
}

describe('MuiRouterLinkActive', () => {
  it('is inactive when the route does not match', async () => {
    const { el } = await renderHost(Host, [provideRouter(routes)]);
    expect(root(el, 'a').hasAttribute('aria-current')).toBe(false);
    expect(root(el, 'a').classList.contains('Mui-selected')).toBe(false);
  });

  it('sets aria-current and selected for the active route and follows navigation', async () => {
    const { el } = await renderHost(Host, [provideRouter(routes)]);
    await TestBed.inject(Router).navigateByUrl('/a');
    await settle();
    expect(root(el, 'a').getAttribute('aria-current')).toBe('page');
    expect(root(el, 'a').classList.contains('Mui-selected')).toBe(true);

    await TestBed.inject(Router).navigateByUrl('/b');
    await settle();
    expect(root(el, 'a').hasAttribute('aria-current')).toBe(false);
    expect(root(el, 'a').classList.contains('Mui-selected')).toBe(false);
  });

  it('matches a parent route unless exact is set', async () => {
    const { el } = await renderHost(Host, [provideRouter(routes)]);
    await TestBed.inject(Router).navigateByUrl('/a/1');
    await settle();
    expect(root(el, 'a').getAttribute('aria-current')).toBe('page');
    expect(root(el, 'exact').hasAttribute('aria-current')).toBe(false);
  });

  it('sets only aria-current when selected is not requested', async () => {
    const { el } = await renderHost(Host, [provideRouter(routes)]);
    await TestBed.inject(Router).navigateByUrl('/b');
    await settle();
    expect(root(el, 'plain').getAttribute('aria-current')).toBe('page');
    expect(root(el, 'plain').classList.contains('Mui-selected')).toBe(false);
  });

  it('uses the value of ariaCurrentWhenActive and can switch it off', async () => {
    const { el, host } = await renderHost(CurrentHost, [provideRouter(routes)]);
    await TestBed.inject(Router).navigateByUrl('/a');
    await settle();
    expect(root(el, 'current').getAttribute('aria-current')).toBe('page');
    host.current.set(true);
    await settle();
    expect(root(el, 'current').getAttribute('aria-current')).toBe('true');
    host.current.set(false);
    await settle();
    expect(root(el, 'current').hasAttribute('aria-current')).toBe(false);
  });

  it('emits isActiveChange when the state changes', async () => {
    const { host } = await renderHost(CurrentHost, [provideRouter(routes)]);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/a');
    await settle();
    await router.navigateByUrl('/b');
    await settle();
    expect(host.changes).toEqual([true, false]);
  });
});

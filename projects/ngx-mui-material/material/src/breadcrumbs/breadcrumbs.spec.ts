import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiLink } from '../link/link';
import { MuiTypography } from '../typography/typography';
import { MuiBreadcrumbs } from './breadcrumbs';

describeWrapperContract({
  wrapper: MuiBreadcrumbs,
  root: '.MuiBreadcrumbs-root',
  inputs: {
    maxItems: [3, 5],
    itemsBeforeCollapse: [1, 2],
    expandText: ['Show path', 'Expand'],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiBreadcrumbs, MuiLink, MuiTypography],
  template: `<mui-breadcrumbs id="crumbs" [maxItems]="max()" expandText="Show path" separator="›">
    <mui-link href="/" underline="hover">Home</mui-link>
    <mui-link href="/a" underline="hover">Catalog</mui-link>
    @for (name of middle(); track name) {
      <mui-link href="/x" underline="hover">{{ name }}</mui-link>
    }
    <mui-typography>Current</mui-typography>
  </mui-breadcrumbs>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly max = signal<number | undefined>(undefined);
  readonly middle = signal<string[]>([]);
}

const items = (el: HTMLElement) =>
  [...el.querySelectorAll<HTMLElement>('.MuiBreadcrumbs-li')].map((li) => li.textContent);

describe('MuiBreadcrumbs', () => {
  it('renders links and text as list items with separators in between', async () => {
    const { el } = await renderHost(Host);
    expect(items(el)).toEqual(['Home', 'Catalog', 'Current']);
    const separators = [...el.querySelectorAll('.MuiBreadcrumbs-separator')];
    expect(separators.map((s) => s.textContent)).toEqual(['›', '›']);
    expect(el.querySelector('ol')?.closest('nav')).not.toBeNull();
    expect(el.querySelector('a.MuiLink-root')?.getAttribute('href')).toBe('/');
  });

  it('follows added and removed items', async () => {
    const { el, host } = await renderHost(Host);
    host.middle.set(['Shoes']);
    await flush();
    expect(items(el)).toEqual(['Home', 'Catalog', 'Shoes', 'Current']);
    host.middle.set([]);
    await flush();
    expect(items(el)).toEqual(['Home', 'Catalog', 'Current']);
  });

  it('collapses long paths behind a button that expands them', async () => {
    const { el, host } = await renderHost(Host);
    host.middle.set(['One', 'Two', 'Three']);
    host.max.set(3);
    await flush();
    expect(el.querySelectorAll('li:not(.MuiBreadcrumbs-separator)')).toHaveLength(3);
    el.querySelector<HTMLElement>('[aria-label="Show path"]')!.click();
    await flush();
    expect(items(el)).toHaveLength(6);
  });
});

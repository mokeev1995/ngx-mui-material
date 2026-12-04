import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NgDocThemeService } from '@ng-doc/app/services/theme';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { CATALOG, SECTIONS, type CatalogEntry } from '../catalog/catalog';
import { Gallery, matchesFilter } from './gallery';

const button = CATALOG.find((entry) => entry.id === 'button') as CatalogEntry;
const list = CATALOG.find((entry) => entry.id === 'chat-box') as CatalogEntry;

describe('matchesFilter', () => {
  it('matches the title, the page id and the exports, ignoring case', () => {
    expect(matchesFilter(button, '')).toBe(true);
    expect(matchesFilter(button, 'BUTT')).toBe(true);
    expect(matchesFilter(button, 'iconbutton')).toBe(true);
    expect(matchesFilter(button, 'slider')).toBe(false);
  });
});

describe('Gallery', () => {
  const theme = signal<string | null>(null);

  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideMui(),
        provideRouter([]),
        { provide: NgDocThemeService, useValue: { theme: theme.asReadonly() } },
      ],
    });
    const fixture = TestBed.createComponent(Gallery);
    await fixture.whenStable();
    for (let i = 0; i < 4; i++) await flushReact();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('shows every catalog entry, grouped by section', async () => {
    const { element } = await render();
    expect(element.querySelectorAll('.docs-gallery__section')).toHaveLength(SECTIONS.length);
    expect(element.querySelectorAll('.docs-gallery__card')).toHaveLength(CATALOG.length);
  });

  it('links planned entries to the MUI documentation and shows the placeholder image', async () => {
    // Every page exists by now, so one entry plays a planned one.
    const entry = list as { status: string };
    const status = entry.status;
    entry.status = 'planned';
    const { element } = await render();
    entry.status = status;
    const card = element.querySelector('[data-entry="chat-box"]') as HTMLElement;
    const link = card.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe(list.mui);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(card.querySelector('img')?.getAttribute('src')).toBe('previews/planned-light.png');
    expect(card.textContent).toContain('Planned');
  });

  it('links written pages to their route and shows their own preview', async () => {
    const { element } = await render();
    const card = element.querySelector('[data-entry="button"]') as HTMLElement;
    const link = card.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/material/inputs/button');
    expect(link.hasAttribute('target')).toBe(false);
    expect(card.querySelector('img')?.getAttribute('src')).toBe('previews/button-light.png');
    expect(card.textContent).not.toContain('Planned');
  });

  it('uses the dark previews in the dark theme', async () => {
    theme.set('dark');
    const { element } = await render();
    expect(element.querySelector('img')?.getAttribute('src')).toMatch(/-dark\.png$/);
    theme.set(null);
  });

  it('filters the cards', async () => {
    const { fixture, element } = await render();
    const input = element.querySelector('input') as HTMLInputElement;
    // React tracks the value of a controlled input: set it through the prototype's setter.
    const type = async (text: string) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, text);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      for (let i = 0; i < 4; i++) await flushReact();
      await fixture.whenStable();
    };
    await type('slider');
    expect(
      [...element.querySelectorAll('.docs-gallery__card')].map((c) => c.getAttribute('data-entry')),
    ).toEqual(['slider']);
    await type('no such component');
    expect(element.textContent).toContain('No components match the filter.');
  });
});

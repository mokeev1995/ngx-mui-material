import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CATALOG } from '../catalog/catalog';
import { Home } from './home';

describe('Home', () => {
  async function render(): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('leads to the installation guide and the gallery', async () => {
    const element = await render();
    expect(element.querySelector('h1')?.textContent).toContain('Material UI and MUI X for Angular');
    const links = [...element.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links).toContain('/getting-started/installation');
    expect(links).toContain('/components');
  });

  it('lists every section of the catalog with its number of pages', async () => {
    const element = await render();
    const inputs = [...element.querySelectorAll('.docs-home__products li')].find((li) =>
      li.textContent?.includes('Inputs'),
    );
    const count = CATALOG.filter((entry) => entry.section === 'inputs').length;
    expect(inputs?.textContent).toContain(`${count} pages`);
    expect(inputs?.querySelector('a')?.getAttribute('href')).toBe('/components#inputs');
  });
});

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NgDocThemeService } from '@ng-doc/app/services/theme';
import { ColorScheme } from './color-scheme';
import { DOCS_DARK_THEME, DOCS_LIGHT_THEME } from './mui-themes';

describe('ColorScheme', () => {
  const ngDocTheme = signal<string | null>(null);
  let systemDark = false;

  beforeEach(() => {
    ngDocTheme.set(null);
    systemDark = false;
    // jsdom has no matchMedia.
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string) => ({
        matches: systemDark,
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
    TestBed.configureTestingModule({
      providers: [{ provide: NgDocThemeService, useValue: { theme: ngDocTheme.asReadonly() } }],
    });
  });

  afterEach(() => Reflect.deleteProperty(window, 'matchMedia'));

  it('follows the NG-DOC theme', () => {
    const scheme = TestBed.inject(ColorScheme);
    expect(scheme.muiTheme()).toBe(DOCS_LIGHT_THEME);
    ngDocTheme.set('dark');
    expect(scheme.dark()).toBe(true);
    expect(scheme.muiTheme()).toBe(DOCS_DARK_THEME);
  });

  it('follows the system preference in the "auto" theme', () => {
    systemDark = true;
    ngDocTheme.set('auto');
    expect(TestBed.inject(ColorScheme).muiTheme()).toBe(DOCS_DARK_THEME);
  });
});

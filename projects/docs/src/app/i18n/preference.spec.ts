import { preferredLocale, redirectToPreferredLocale, rememberLocale } from './preference';

const storage = (value: string | null) => ({ getItem: () => value, setItem: vi.fn() });

describe('locale preference', () => {
  it('prefers the saved language', () => {
    expect(preferredLocale(storage('ru'), ['en-US'])).toBe('ru');
  });

  it('ignores an unknown saved language and takes the first supported one of the browser', () => {
    expect(preferredLocale(storage('xx'), ['de-DE', 'ru-RU', 'en'])).toBe('ru');
    expect(preferredLocale(storage(null), ['fr', 'RU'])).toBe('ru');
  });

  it('falls back to the default language', () => {
    expect(preferredLocale(storage(null), ['de'])).toBe('en');
    expect(preferredLocale(undefined, [])).toBe('en');
  });

  it('survives a storage that throws', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };
    expect(preferredLocale(broken, ['ru'])).toBe('ru');
    expect(() => rememberLocale(broken, 'ru')).not.toThrow();
  });

  it('saves the language', () => {
    const store = storage(null);
    rememberLocale(store, 'ru');
    expect(store.setItem).toHaveBeenCalledWith('docs-locale', 'ru');
  });

  it('redirects the default site to the preferred language, keeping the page', () => {
    const replace = vi.fn();
    const win = {
      location: { pathname: '/ngx-mui-material/components', search: '?q=1', hash: '#a', replace },
      document: { baseURI: 'http://x/ngx-mui-material/' },
      localStorage: storage('ru'),
      navigator: { languages: ['en'] },
    };
    expect(redirectToPreferredLocale(win, 'en')).toBe(true);
    expect(replace).toHaveBeenCalledWith('/ngx-mui-material/ru/components?q=1#a');
  });

  it('does not redirect when the language matches, or from a non-default site', () => {
    const replace = vi.fn();
    const win = {
      location: { pathname: '/ngx-mui-material/', search: '', hash: '', replace },
      document: { baseURI: 'http://x/ngx-mui-material/' },
      localStorage: storage('en'),
      navigator: { languages: ['ru'] },
    };
    expect(redirectToPreferredLocale(win, 'en')).toBe(false);
    expect(redirectToPreferredLocale({ ...win, localStorage: storage('ru') }, 'ru')).toBe(false);
    expect(replace).not.toHaveBeenCalled();
  });
});

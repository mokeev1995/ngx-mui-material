import { DOCS_LOCALE, localeHref, t } from './i18n';

describe('docs i18n', () => {
  it('defaults to English', () => {
    expect(DOCS_LOCALE).toBe('en');
    expect(t({ en: 'Components', ru: 'Компоненты' })).toBe('Components');
    expect(t({ en: 'Components', ru: 'Компоненты' }, 'ru')).toBe('Компоненты');
  });

  it('links a page to the same page of another language', () => {
    expect(localeHref('/ngx-mui-material/', '/components?q=1', 'ru', 'en')).toBe(
      '/ngx-mui-material/ru/components?q=1',
    );
    expect(localeHref('/ngx-mui-material/ru/', '/components', 'en', 'ru')).toBe(
      '/ngx-mui-material/components',
    );
    expect(localeHref('/ngx-mui-material/ru', '/', 'en', 'ru')).toBe('/ngx-mui-material/');
    expect(localeHref('/', '/', 'ru', 'en')).toBe('/ru/');
    expect(localeHref('/ngx-mui-material/', '/a', 'ru', 'en', 'http://localhost:4300')).toBe(
      'http://localhost:4300/ngx-mui-material/ru/a',
    );
  });
});

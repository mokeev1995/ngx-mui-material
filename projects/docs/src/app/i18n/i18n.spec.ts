import { DOCS_LOCALE, otherLocaleHref, t } from './i18n';

describe('docs i18n', () => {
  it('defaults to English', () => {
    expect(DOCS_LOCALE).toBe('en');
    expect(t({ en: 'Components', ru: 'Компоненты' })).toBe('Components');
    expect(t({ en: 'Components', ru: 'Компоненты' }, 'ru')).toBe('Компоненты');
  });

  it('links a page to the same page of the other language', () => {
    expect(otherLocaleHref('/ngx-mui-material/', '/components?q=1', 'en')).toBe(
      '/ngx-mui-material/ru/components?q=1',
    );
    expect(otherLocaleHref('/ngx-mui-material/ru/', '/components', 'ru')).toBe(
      '/ngx-mui-material/components',
    );
    expect(otherLocaleHref('/ngx-mui-material/ru', '/', 'ru')).toBe('/ngx-mui-material/');
    expect(otherLocaleHref('/', '/', 'en')).toBe('/ru/');
  });
});

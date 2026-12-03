import { TestBed } from '@angular/core/testing';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ɵMUI_FEATURE_ORDER, withMuiTheme } from 'ngx-mui-material';
import { createTheme } from '@mui/material/styles';
import { withDatePickers } from './with-date-pickers';

function propsOf(feature: ReturnType<typeof withDatePickers>): Record<string, unknown> {
  return TestBed.runInInjectionContext(() => feature.ɵreact[0]!.props()) as Record<string, unknown>;
}

describe('withDatePickers', () => {
  it('adds a LocalizationProvider with the adapter, locale, formats and texts', () => {
    const feature = withDatePickers({
      dateAdapter: AdapterDayjs,
      adapterLocale: 'ru',
      dateFormats: { keyboardDate: 'DD.MM.YYYY' },
      localeText: { fieldDayPlaceholder: () => 'дд' },
    });
    expect(feature.ɵreact).toHaveLength(1);
    expect(feature.ɵreact[0]!.component).toBe(LocalizationProvider);
    const props = propsOf(feature);
    expect(props['dateAdapter']).toBe(AdapterDayjs);
    expect(props['adapterLocale']).toBe('ru');
    expect(props['dateFormats']).toEqual({ keyboardDate: 'DD.MM.YYYY' });
    expect(props['localeText']).toBeDefined();
  });

  it('is placed after the theme and the baseline, in the localization slot', () => {
    const feature = withDatePickers({ dateAdapter: AdapterDayjs });
    const theme = withMuiTheme(createTheme());
    expect(feature.ɵorder).toBe(ɵMUI_FEATURE_ORDER.localization);
    expect(feature.ɵorder).toBeGreaterThan(theme.ɵorder);
  });

  it('accepts a function for reactive options, evaluated in an injection context', () => {
    const feature = withDatePickers(() => ({ dateAdapter: AdapterDayjs, adapterLocale: 'en' }));
    expect(propsOf(feature)['adapterLocale']).toBe('en');
  });
});

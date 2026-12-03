import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import {
  NG_DOC_DEFAULT_PAGE_PROCESSORS,
  NG_DOC_DEFAULT_PAGE_SKELETON,
  NgDocDefaultSearchEngine,
  provideMainPageProcessor,
  provideNgDocApp,
  providePageSkeleton,
  provideSearchEngine,
} from '@ng-doc/app';
import { provideNgDocTexts } from '@ng-doc/app/providers/texts';
import { NG_DOC_TEXTS_RU } from '@ng-doc/app/texts/ru';
import { NG_DOC_ROUTING, provideNgDocContext } from '@ng-doc/generated';
import { stemmer as russianStemmer } from '@orama/stemmers/russian';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ruRU } from '@mui/x-date-pickers/locales';
import 'dayjs/locale/ru';
import { provideMui, withMuiFormErrors, withMuiTheme, withStyledEngine } from 'ngx-mui-material';
import { withDatePickers } from 'ngx-mui-material/x-date-pickers';
import { routes } from './app.routes';
import { demoErrorMessages, demoShowErrorsWhen } from './forms-demo-config';
import { DOCS_LOCALE } from './i18n/i18n';
import { ColorScheme } from './theme/color-scheme';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      [...routes, ...NG_DOC_ROUTING],
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideClientHydration(),
    provideHttpClient(withFetch()),
    provideNgDocContext(),
    provideNgDocApp(),
    DOCS_LOCALE === 'ru' ? provideNgDocTexts(NG_DOC_TEXTS_RU) : [],
    provideSearchEngine(
      NgDocDefaultSearchEngine,
      DOCS_LOCALE === 'ru' ? { stemmer: russianStemmer } : undefined,
    ),
    providePageSkeleton(NG_DOC_DEFAULT_PAGE_SKELETON),
    provideMainPageProcessor(NG_DOC_DEFAULT_PAGE_PROCESSORS),
    // The demos use the library as an application does; their theme follows NG-DOC's theme.
    provideMui(
      withStyledEngine({ injectFirst: true }),
      withMuiTheme(() => inject(ColorScheme).muiTheme()),
      withDatePickers({
        dateAdapter: AdapterDayjs,
        adapterLocale: DOCS_LOCALE,
        localeText:
          DOCS_LOCALE === 'ru'
            ? ruRU.components.MuiLocalizationProvider.defaultProps.localeText
            : undefined,
      }),
      withMuiFormErrors({
        messages: demoErrorMessages,
        // A function that reads a signal: the Forms guide switches it.
        showWhen: (state) => {
          const when = demoShowErrorsWhen();
          return when === 'touched'
            ? state.touched
            : when === 'dirty'
              ? state.dirty
              : state.submitted;
        },
      }),
    ),
  ],
};

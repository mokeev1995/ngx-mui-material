import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { DOCS_LOCALE } from './app/i18n/i18n';
import { redirectToPreferredLocale } from './app/i18n/preference';

// The development server builds one language, so it never redirects (its menu links elsewhere).
const redirected =
  !process.env['DOCS_SWITCH_ORIGIN'] && redirectToPreferredLocale(window, DOCS_LOCALE);

if (!redirected) bootstrapApplication(App, appConfig).catch((err) => console.error(err));

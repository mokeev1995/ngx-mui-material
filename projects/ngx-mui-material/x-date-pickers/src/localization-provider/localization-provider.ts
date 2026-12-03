import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import type { LocalizationProviderProps } from '@mui/x-date-pickers/LocalizationProvider';
import { ReactScope, reactProvider } from 'ngx-react-interop';

/**
 * MUI `LocalizationProvider` for a part of the application: the pickers inside it use its date
 * adapter, locale, formats and texts instead of the ones from `withDatePickers()`.
 *
 * @see https://mui.com/x/react-date-pickers/base-concepts/
 * @muiNotWrapper provides the date library to the pickers inside it and renders no MUI element
 *
 * @example
 * ```html
 * <mui-localization-provider [dateAdapter]="adapter" adapterLocale="ru">
 *   <mui-date-picker />
 * </mui-localization-provider>
 * ```
 */
@Component({
  selector: 'mui-localization-provider',
  imports: [ReactScope],
  template: `<react-scope [providers]="providers()"><ng-content /></react-scope>`,
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiLocalizationProvider {
  /** MUI `dateAdapter` prop: the date adapter class, for example `AdapterDayjs`. */
  readonly dateAdapter = input<LocalizationProviderProps<unknown>['dateAdapter']>();
  /** MUI `adapterLocale` prop. */
  readonly adapterLocale = input<LocalizationProviderProps<unknown>['adapterLocale']>();
  /** MUI `dateFormats` prop. */
  readonly dateFormats = input<LocalizationProviderProps<unknown>['dateFormats']>();
  /** MUI `dateLibInstance` prop. */
  readonly dateLibInstance = input<LocalizationProviderProps<unknown>['dateLibInstance']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<LocalizationProviderProps<unknown>['localeText']>();

  protected readonly providers = computed(() => [
    reactProvider(LocalizationProvider, {
      dateAdapter: this.dateAdapter(),
      adapterLocale: this.adapterLocale(),
      dateFormats: this.dateFormats(),
      dateLibInstance: this.dateLibInstance(),
      localeText: this.localeText(),
    }),
  ]);
}

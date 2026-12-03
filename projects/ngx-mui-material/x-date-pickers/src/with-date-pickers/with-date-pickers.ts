import {
  LocalizationProvider,
  type LocalizationProviderProps,
} from '@mui/x-date-pickers/LocalizationProvider';
import { ɵMUI_FEATURE_ORDER, ɵmuiFeature, type MuiFeature } from 'ngx-mui-material';
import { reactProvider } from 'ngx-react-interop';

/** Options of {@link withDatePickers}: the props of MUI's `LocalizationProvider` without `children`. */
export type MuiDatePickersOptions<TLocale = unknown> = Omit<
  LocalizationProviderProps<TLocale>,
  'children'
>;

/**
 * Sets up the date library for all pickers of the application: wraps the shared React tree in
 * MUI's `LocalizationProvider`. It sits inside the theme, whatever the order of the features.
 *
 * @param options - `dateAdapter` (for example `AdapterDayjs`), `adapterLocale`, `dateFormats`,
 * `localeText`; or a function returning them, run in an injection context.
 * @returns a feature for `provideMui()` / `provideMuiScope()`.
 *
 * @example
 * ```ts
 * provideMui(withMuiTheme(theme), withDatePickers({ dateAdapter: AdapterDayjs, adapterLocale: 'ru' }));
 * ```
 */
export function withDatePickers<TLocale = unknown>(
  options: MuiDatePickersOptions<TLocale> | (() => MuiDatePickersOptions<TLocale>),
): MuiFeature {
  const read = typeof options === 'function' ? options : () => options;
  return ɵmuiFeature('date-pickers', ɵMUI_FEATURE_ORDER.localization, [
    reactProvider(LocalizationProvider, () => ({ ...read() })),
  ]);
}

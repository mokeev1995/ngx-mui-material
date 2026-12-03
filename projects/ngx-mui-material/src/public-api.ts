/*
 * Public API Surface of ngx-mui-material
 */
export { VERSION } from './lib/version';

// Providers and theme
export { provideMui, provideMuiScope } from './lib/providers/provide-mui';
export {
  withCssBaseline,
  withMuiTheme,
  withStyledEngine,
  type MuiStyledEngineOptions,
} from './lib/providers/features';
export type { MuiFeature } from './lib/providers/mui-feature';
export { injectMuiTheme } from './lib/theme/inject-mui-theme';
export { muiMediaQuery } from './lib/theme/mui-media-query';
export {
  injectColorScheme,
  type MuiColorMode,
  type MuiColorScheme,
} from './lib/theme/inject-color-scheme';

// Props and DOM attributes
export { MuiProps } from './lib/attributes/mui-props';
export {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  type MuiDomAttributeProps,
} from './lib/attributes/mui-dom-attributes';

// Forms
export {
  MUI_DEFAULT_ERROR_MESSAGES,
  withMuiFormErrors,
  type MuiErrorMessage,
  type MuiErrorState,
  type MuiFormErrorsConfig,
  type MuiShowErrorsWhen,
} from './lib/forms/form-errors';
export { MuiFormControlBinding, type MuiControlStatus } from './lib/forms/mui-form-control-binding';
export { MUI_VALUE_HOST, provideMuiValueHost, type MuiValueHost } from './lib/forms/value-host';
export {
  injectMuiFieldState,
  type MuiFieldHost,
  type MuiFieldState,
} from './lib/forms/field-state';
export { injectMuiParseErrors, type MuiParseError } from './lib/forms/parse-errors';

// Internal: shared by the entry points of this package. Not part of the supported API.
export { MUI_FEATURE_ORDER as ɵMUI_FEATURE_ORDER, ɵmuiFeature } from './lib/providers/mui-feature';
export {
  ɵCollector,
  ɵcollectableChild,
  ɵcreateCollector,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  type ɵCollectableChild,
  type ɵCollectableChildOptions,
  type ɵCollectedChild,
} from './lib/children/collector';
export { ɵsecondArgument, ɵtargetChecked, ɵtargetValue } from './lib/internal/output-values';

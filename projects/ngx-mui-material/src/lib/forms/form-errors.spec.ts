import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MUI_DEFAULT_ERROR_MESSAGES,
  injectMuiFormErrors,
  withMuiFormErrors,
  formatMuiError,
  showsMuiError,
  type MuiFormErrors,
} from './form-errors';

const config: MuiFormErrors = {
  messages: MUI_DEFAULT_ERROR_MESSAGES,
  showWhen: 'touched',
  pendingLabel: 'Validating',
};

describe('default error messages', () => {
  it.each([
    ['required', true, 'This field is required'],
    ['email', true, 'Enter a valid email address'],
    ['minlength', { requiredLength: 3 }, 'Enter at least 3 characters'],
    ['minLength', { minLength: 4 }, 'Enter at least 4 characters'],
    ['maxlength', { requiredLength: 9 }, 'Enter at most 9 characters'],
    ['min', { min: 1 }, 'Enter a value of at least 1'],
    ['max', { max: 5 }, 'Enter a value of at most 5'],
    ['pattern', {}, 'Enter a value in the expected format'],
    ['invalidDate', true, 'Enter a valid date'],
    ['minDate', true, 'The date is too early'],
    ['maxDate', true, 'The date is too late'],
    ['minTime', true, 'The time is too early'],
    ['maxTime', true, 'The time is too late'],
    ['disablePast', true, 'Past dates are not available'],
    ['disableFuture', true, 'Future dates are not available'],
    ['shouldDisableDate', true, 'This date is not available'],
    ['shouldDisableTime', true, 'This time is not available'],
  ])('%s', (key, error, text) => {
    expect(formatMuiError(config, key, error)).toBe(text);
  });

  it('is undefined for keys without a message', () => {
    expect(formatMuiError(config, 'custom', true)).toBeUndefined();
  });

  it('passes an empty object to message functions for non-object errors', () => {
    const custom: MuiFormErrors = {
      ...config,
      messages: { odd: (error) => `[${Object.keys(error).length}]` },
    };
    expect(formatMuiError(custom, 'odd', true)).toBe('[0]');
  });
});

describe('showsMuiError', () => {
  const state = { touched: false, dirty: true, submitted: false };

  it('supports the built-in strategies and a function', () => {
    expect(showsMuiError('touched', state)).toBe(false);
    expect(showsMuiError('dirty', state)).toBe(true);
    expect(showsMuiError('submitted', state)).toBe(false);
    expect(showsMuiError((s) => s.dirty && !s.touched, state)).toBe(true);
  });
});

describe('withMuiFormErrors with a function', () => {
  const read = (feature: ReturnType<typeof withMuiFormErrors>) => {
    TestBed.configureTestingModule({ providers: [...feature.ɵproviders] });
    return TestBed.runInInjectionContext(() => injectMuiFormErrors());
  };

  it('evaluates the function on every read, so signals in it are followed', () => {
    const lang = signal('Required');
    const errors = read(withMuiFormErrors(() => ({ messages: { required: lang() } })));
    expect(formatMuiError(errors(), 'required', true)).toBe('Required');
    lang.set('Обязательно');
    expect(formatMuiError(errors(), 'required', true)).toBe('Обязательно');
  });

  it('keeps the English defaults for keys it does not set', () => {
    const errors = read(withMuiFormErrors(() => ({ messages: { required: 'x' } })));
    expect(formatMuiError(errors(), 'minDate', true)).toBe('The date is too early');
  });
});

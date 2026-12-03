import dayjs from 'dayjs';
import { demoErrorMessages } from '../../../../forms-demo-config';
import {
  COUNTRIES,
  errorText,
  PLANS,
  hasAnyChannel,
  isAdult,
  isStrongPassword,
  isWorkingFuture,
  passwordsMatch,
} from './registration-fields';

const now = dayjs('2026-12-03T10:00');

describe('registration fields', () => {
  it('has options for the choice controls', () => {
    expect(COUNTRIES.length).toBeGreaterThan(2);
    expect(PLANS.map((plan) => plan.value)).toEqual(['free', 'pro', 'business']);
  });

  describe('isStrongPassword', () => {
    it('wants 8 characters with a letter and a digit', () => {
      expect(isStrongPassword('abcdefg1')).toBe(true);
      expect(isStrongPassword('abcdefg')).toBe(false);
      expect(isStrongPassword('abcdefgh')).toBe(false);
      expect(isStrongPassword('12345678')).toBe(false);
    });
  });

  describe('passwordsMatch', () => {
    it('compares the two values', () => {
      expect(passwordsMatch('secret12', 'secret12')).toBe(true);
      expect(passwordsMatch('secret12', 'secret13')).toBe(false);
    });

    it('does not complain about an empty confirmation (required says that)', () => {
      expect(passwordsMatch('secret12', '')).toBe(true);
    });
  });

  describe('isAdult', () => {
    it('accepts 18 years exactly and refuses younger people', () => {
      expect(isAdult(dayjs('2008-12-03'), now)).toBe(true);
      expect(isAdult(dayjs('2008-12-04'), now)).toBe(false);
    });

    it('accepts an empty value (required says that)', () => {
      expect(isAdult(null, now)).toBe(true);
    });
  });

  describe('hasAnyChannel', () => {
    it('wants at least one channel', () => {
      expect(hasAnyChannel({ email: false, sms: false, push: false })).toBe(false);
      expect(hasAnyChannel({ email: false, sms: true, push: false })).toBe(true);
    });
  });

  describe('isWorkingFuture', () => {
    it('accepts a working-hours slot in the future', () => {
      expect(isWorkingFuture(dayjs('2026-12-04T10:00'), now)).toBe(true);
    });

    it('refuses the past, early and late hours', () => {
      expect(isWorkingFuture(dayjs('2026-12-02T10:00'), now)).toBe(false);
      expect(isWorkingFuture(dayjs('2026-12-04T08:59'), now)).toBe(false);
      expect(isWorkingFuture(dayjs('2026-12-04T18:01'), now)).toBe(false);
    });

    it('accepts an empty value (required says that)', () => {
      expect(isWorkingFuture(null, now)).toBe(true);
    });
  });

  it('has a message for every key a validator reports, in both languages', () => {
    for (const key of [
      'required',
      'weakPassword',
      'mismatch',
      'adult',
      'atLeastOne',
      'workingHours',
      'taken',
    ]) {
      expect(key in demoErrorMessages).toBe(true);
    }
  });

  describe('errorText', () => {
    it('prefers the message of the error', () => {
      expect(errorText({ kind: 'required', message: 'Mine' })).toBe('Mine');
    });

    it('falls back to the demo text of the key, Angular and Signal Forms spellings alike', () => {
      expect(errorText({ kind: 'required' })).toBe(String(demoErrorMessages['required']));
      expect(errorText({ kind: 'minLength' }, { requiredLength: 2 })).toContain('2');
      expect(errorText({ kind: 'unheard' })).toBe('unheard');
    });
  });
});

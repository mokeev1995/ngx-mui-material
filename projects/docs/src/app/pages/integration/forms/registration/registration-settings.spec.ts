import { TestBed } from '@angular/core/testing';
import { RegistrationSettings } from './registration-settings';

describe('RegistrationSettings', () => {
  it('starts with Signal Forms, outlined, medium and a successful submit', () => {
    const settings = TestBed.inject(RegistrationSettings);
    expect(settings.implementation()).toBe('signal');
    expect(settings.variant()).toBe('outlined');
    expect(settings.size()).toBe('medium');
    expect(settings.outcome()).toBe('success');
  });
});

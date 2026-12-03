import { TestBed } from '@angular/core/testing';
import { RegistrationBase, emptyRegistration } from './registration-base';
import { RegistrationSettings } from './registration-settings';

class Probe extends RegistrationBase {
  submit() {
    return this.send(emptyRegistration());
  }
}

describe('RegistrationBase', () => {
  let probe: Probe;
  let settings: RegistrationSettings;

  beforeEach(() => {
    vi.useFakeTimers();
    probe = TestBed.runInInjectionContext(() => new Probe());
    settings = TestBed.inject(RegistrationSettings);
  });
  afterEach(() => vi.useRealTimers());

  it('starts empty and idle', () => {
    expect(probe.state().kind).toBe('idle');
    expect(emptyRegistration().phones).toEqual(['']);
  });

  it('is submitting while the server thinks, then succeeds with plain data', async () => {
    const sent = probe.submit();
    expect(probe.state().kind).toBe('submitting');
    await vi.advanceTimersByTimeAsync(1200);
    await sent;
    const state = probe.state();
    expect(state.kind).toBe('success');
    expect(state).toMatchObject({ kind: 'success', data: { shirt: 'M' } });
  });

  it('keeps the field errors of the server', async () => {
    settings.outcome.set('serverError');
    const sent = probe.submit();
    await vi.advanceTimersByTimeAsync(1200);
    await sent;
    expect(probe.state().kind).toBe('serverError');
    expect(Object.keys(probe.serverErrors())).toEqual(['email', 'city']);
  });

  it('reports a network error', async () => {
    settings.outcome.set('networkError');
    const sent = probe.submit();
    await vi.advanceTimersByTimeAsync(1200);
    await sent;
    expect(probe.state().kind).toBe('networkError');
  });
});

import { TestBed } from '@angular/core/testing';
import { FakeRegistrationApi, TAKEN_EMAIL } from './fake-registration-api';

describe('FakeRegistrationApi', () => {
  let api: FakeRegistrationApi;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({});
    api = TestBed.inject(FakeRegistrationApi);
  });

  afterEach(() => vi.useRealTimers());

  it('answers a submit after the delay, not before', async () => {
    let done = false;
    void api.submit({ name: 'Ann' }, 'success').then(() => (done = true));
    await vi.advanceTimersByTimeAsync(1199);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toBe(true);
  });

  it('echoes the data on success', async () => {
    const result = api.submit({ name: 'Ann' }, 'success');
    await vi.advanceTimersByTimeAsync(1200);
    await expect(result).resolves.toEqual({ ok: true, data: { name: 'Ann' } });
  });

  it('returns field errors and a form error for a server validation error', async () => {
    const result = api.submit({ name: 'Ann' }, 'serverError');
    await vi.advanceTimersByTimeAsync(1200);
    const answer = await result;
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(Object.keys(answer.fieldErrors)).toEqual(['email', 'city']);
    expect(answer.formError).toBeTruthy();
  });

  it('rejects on a network error', async () => {
    const result = api.submit({ name: 'Ann' }, 'networkError');
    const caught = result.catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(1200);
    expect(await caught).toBeInstanceOf(Error);
  });

  it('knows which email is taken', async () => {
    const taken = api.emailAvailable(TAKEN_EMAIL);
    const free = api.emailAvailable('free@example.com');
    await vi.advanceTimersByTimeAsync(500);
    await expect(taken).resolves.toBe(false);
    await expect(free).resolves.toBe(true);
  });

  it('finds cities by a part of the name, ignoring case', async () => {
    const found = api.cities('par');
    await vi.advanceTimersByTimeAsync(300);
    const names = await found;
    expect(names).toContain('Paris');
    expect(names.every((name) => name.toLowerCase().includes('par'))).toBe(true);
  });
});

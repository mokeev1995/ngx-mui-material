import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';
import { provideMui, withMuiFormErrors } from 'ngx-mui-material';
import { withDatePickers } from 'ngx-mui-material/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { flushReact } from 'ngx-react-interop/testing';
import { demoErrorMessages } from '../../../../../forms-demo-config';
import { emptyRegistration } from '../registration-base';
import { RegistrationSettings } from '../registration-settings';
import { RegistrationSignalForms } from './registration-signal-forms';

const valid = () => ({
  ...emptyRegistration(),
  name: 'Ann',
  email: 'ann@example.com',
  password: 'secret123',
  confirm: 'secret123',
  country: 'de',
  city: 'Berlin',
  contact: 'email',
  terms: true,
  birthday: dayjs('1990-01-01'),
  callTime: dayjs('2026-01-01T10:00'),
  slot: dayjs().add(2, 'day').hour(10).minute(0),
  phones: ['+49 123 456 789'],
});

describe('RegistrationSignalForms', () => {
  it('keeps the data on a network error', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const fixture = await render();
    const host = fixture.componentInstance;
    TestBed.inject(RegistrationSettings).outcome.set('networkError');
    host.model.set(valid());
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(2000);
    await sent;
    expect(host.state().kind).toBe('networkError');
    expect(host.model().name).toBe('Ann');
    vi.useRealTimers();
  });

  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideMui(
          withDatePickers({ dateAdapter: AdapterDayjs }),
          withMuiFormErrors({ messages: demoErrorMessages }),
        ),
      ],
    });
    const fixture = TestBed.createComponent(RegistrationSignalForms);
    await fixture.whenStable();
    await flushReact();
    return fixture;
  }

  it('renders the form with its fields', async () => {
    const fixture = await render();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('form')).not.toBeNull();
    expect(el.querySelectorAll('input').length).toBeGreaterThan(10);
  });

  it('refuses an empty submit: the summary lists the fields and the first one gets focus', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const fixture = await render();
    const host = fixture.componentInstance;
    await host.onSubmit();
    await fixture.whenStable();
    const state = host.state();
    expect(state.kind).toBe('invalid');
    const names = state.kind === 'invalid' ? state.errors.map((error) => error.name) : [];
    expect(names).toEqual(expect.arrayContaining(['name', 'email', 'password', 'terms']));
    vi.useRealTimers();
  });

  it('sends a valid form and shows the result', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const fixture = await render();
    const host = fixture.componentInstance;
    host.model.set(valid());
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(2000);
    await sent;
    expect(host.state().kind).toBe('success');
    vi.useRealTimers();
  });

  it('puts the server errors on their fields', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const fixture = await render();
    const host = fixture.componentInstance;
    TestBed.inject(RegistrationSettings).outcome.set('serverError');
    host.model.set(valid());
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(2000);
    await sent;
    expect(host.state().kind).toBe('serverError');
    expect(
      host.registration
        .email()
        .errors()
        .some((e) => e.kind === 'server'),
    ).toBe(true);
    vi.useRealTimers();
  });

  it('starts over on "Register another"', async () => {
    const fixture = await render();
    const host = fixture.componentInstance;
    host.model.set(valid());
    host.reset();
    expect(host.model().name).toBe('');
    expect(host.state().kind).toBe('idle');
  });
});

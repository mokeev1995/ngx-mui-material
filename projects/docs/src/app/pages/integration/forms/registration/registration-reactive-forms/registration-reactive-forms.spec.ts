import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';
import { provideMui, withMuiFormErrors } from 'ngx-mui-material';
import { withDatePickers } from 'ngx-mui-material/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { flushReact } from 'ngx-react-interop/testing';
import { demoErrorMessages } from '../../../../../forms-demo-config';
import { emptyRegistration } from '../registration-base';
import { RegistrationSettings } from '../registration-settings';
import { RegistrationReactiveForms } from './registration-reactive-forms';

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

describe('RegistrationReactiveForms', () => {
  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideMui(
          withDatePickers({ dateAdapter: AdapterDayjs }),
          withMuiFormErrors({ messages: demoErrorMessages }),
        ),
      ],
    });
    const fixture = TestBed.createComponent(RegistrationReactiveForms);
    await fixture.whenStable();
    await flushReact();
    return fixture;
  }

  /** Puts a value in the form, as many phone controls as it needs. */
  function fill(host: RegistrationReactiveForms, value = valid()) {
    while (host.form.controls.phones.length < value.phones.length) host.addPhone();
    host.form.setValue(value);
  }

  it('renders the form with its fields', async () => {
    const el = (await render()).nativeElement as HTMLElement;
    expect(el.querySelector('form')).not.toBeNull();
    expect(el.querySelectorAll('input').length).toBeGreaterThan(10);
  });

  it('refuses an empty submit: the summary lists the fields and every field is touched', async () => {
    const host = (await render()).componentInstance;
    await host.onSubmit();
    const state = host.state();
    expect(state.kind).toBe('invalid');
    const names = state.kind === 'invalid' ? state.errors.map((error) => error.name) : [];
    expect(names).toEqual(expect.arrayContaining(['name', 'email', 'password', 'terms']));
    expect(host.form.controls.name.touched).toBe(true);
  });

  it('wants the confirmation to match the password', async () => {
    const host = (await render()).componentInstance;
    fill(host, { ...valid(), confirm: 'other-pass1' });
    expect(host.form.controls.confirm.errors).toHaveProperty('mismatch');
    host.form.controls.password.setValue('other-pass1');
    expect(host.form.controls.confirm.errors).toBeNull();
  });

  it('sends a valid form and shows the result', async () => {
    const host = (await render()).componentInstance;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    fill(host);
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    expect(host.state().kind).toBe('success');
    vi.useRealTimers();
  });

  it('puts the server errors on their controls', async () => {
    const host = (await render()).componentInstance;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    TestBed.inject(RegistrationSettings).outcome.set('serverError');
    fill(host);
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    expect(host.state().kind).toBe('serverError');
    expect(host.form.controls.email.errors).toHaveProperty('server');
    vi.useRealTimers();
  });

  it('keeps the data on a network error', async () => {
    const host = (await render()).componentInstance;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    TestBed.inject(RegistrationSettings).outcome.set('networkError');
    fill(host);
    const sent = host.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    expect(host.state().kind).toBe('networkError');
    expect(host.form.controls.name.value).toBe('Ann');
    vi.useRealTimers();
  });

  it('adds and removes phones', async () => {
    const host = (await render()).componentInstance;
    host.addPhone();
    expect(host.form.controls.phones.length).toBe(2);
    host.removePhone(0);
    expect(host.form.controls.phones.length).toBe(1);
  });

  it('starts over on "Register another"', async () => {
    const host = (await render()).componentInstance;
    fill(host);
    host.reset();
    expect(host.form.controls.name.value).toBe('');
    expect(host.state().kind).toBe('idle');
  });
});

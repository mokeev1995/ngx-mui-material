import { ChangeDetectorRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';
import { provideMui, withMuiFormErrors } from 'ngx-mui-material';
import { withDatePickers } from 'ngx-mui-material/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { flushReact } from 'ngx-react-interop/testing';
import { demoErrorMessages } from '../../../../../forms-demo-config';
import { emptyRegistration } from '../registration-base';
import { RegistrationSettings } from '../registration-settings';
import { RegistrationTemplateDriven } from './registration-template-driven';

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

describe('RegistrationTemplateDriven', () => {
  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideMui(
          withDatePickers({ dateAdapter: AdapterDayjs }),
          withMuiFormErrors({ messages: demoErrorMessages }),
        ),
      ],
    });
    const fixture = TestBed.createComponent(RegistrationTemplateDriven);
    await fixture.whenStable();
    await flushReact();
    return fixture;
  }

  /** Puts a value in the model and lets ngModel pick it up. */
  async function fill(
    fixture: Awaited<ReturnType<typeof render>>,
    value: ReturnType<typeof valid> = valid(),
  ) {
    fixture.componentInstance.model = value;
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('renders the form with its fields', async () => {
    const el = (await render()).nativeElement as HTMLElement;
    expect(el.querySelector('form')).not.toBeNull();
    expect(el.querySelectorAll('input').length).toBeGreaterThan(10);
  });

  it('refuses an empty submit: the summary lists the fields', async () => {
    const host = (await render()).componentInstance;
    await host.onSubmit();
    const state = host.state();
    expect(state.kind).toBe('invalid');
    const names = state.kind === 'invalid' ? state.errors.map((error) => error.name) : [];
    expect(names).toEqual(expect.arrayContaining(['name', 'email', 'password', 'terms']));
  });

  it('wants the confirmation to match the password', async () => {
    const fixture = await render();
    await fill(fixture, { ...valid(), confirm: 'other-pass1' });
    expect(fixture.componentInstance.form().controls['confirm']!.errors).toHaveProperty('mismatch');
  });

  it('sends a valid form and shows the result', async () => {
    const fixture = await render();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    await fill(fixture);
    const sent = fixture.componentInstance.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    const state = fixture.componentInstance.state();
    expect(state.kind).toBe('success');
    // Dates reach the server as ISO strings, not as the insides of a Dayjs object.
    expect(state).toMatchObject({ data: { birthday: expect.stringMatching(/^\d{4}-\d\d-\d\dT/) } });
    vi.useRealTimers();
  });

  it('puts the server errors on their controls', async () => {
    const fixture = await render();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    await fill(fixture);
    TestBed.inject(RegistrationSettings).outcome.set('serverError');
    const sent = fixture.componentInstance.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    vi.useRealTimers();
    expect(fixture.componentInstance.state().kind).toBe('serverError');
    expect(fixture.componentInstance.form().controls['email']!.errors).toHaveProperty('server');
  });

  it('keeps the data on a network error', async () => {
    const fixture = await render();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    await fill(fixture);
    TestBed.inject(RegistrationSettings).outcome.set('networkError');
    const sent = fixture.componentInstance.onSubmit();
    await vi.advanceTimersByTimeAsync(3000);
    await sent;
    vi.useRealTimers();
    expect(fixture.componentInstance.state().kind).toBe('networkError');
    expect(fixture.componentInstance.model.name).toBe('Ann');
  });

  it('adds and removes phones', async () => {
    const host = (await render()).componentInstance;
    host.addPhone();
    expect(host.model.phones).toHaveLength(2);
    host.removePhone(0);
    expect(host.model.phones).toHaveLength(1);
  });

  it('starts over on "Register another"', async () => {
    const fixture = await render();
    await fill(fixture);
    fixture.componentInstance.reset();
    expect(fixture.componentInstance.model.name).toBe('');
    expect(fixture.componentInstance.state().kind).toBe('idle');
  });
});

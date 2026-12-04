import { computed, inject, signal } from '@angular/core';
import dayjs from 'dayjs';
import { FakeRegistrationApi } from './fake-registration-api';
import { focusFirstInvalid } from './focus-first-invalid';
import type { Registration } from './registration-fields';
import type { SubmitState } from './registration-result/registration-result';
import { RegistrationSettings } from './registration-settings';

/** The empty form: the start value and what "Register another" returns to. */
export function emptyRegistration(): Registration {
  return {
    name: '',
    email: '',
    password: '',
    confirm: '',
    about: '',
    notes: '',
    country: '',
    interests: [],
    shirt: 'M',
    city: null,
    skills: [],
    plan: 'free',
    contact: null,
    channels: { email: true, sms: false, push: false },
    terms: false,
    newsletter: true,
    budget: [20, 80],
    experience: null,
    guests: null,
    birthday: null,
    arrival: null,
    callTime: null,
    slot: null,
    phones: [''],
  };
}

/** The part of the three registration forms that does not depend on the forms library. */
export abstract class RegistrationBase {
  protected readonly api = inject(FakeRegistrationApi);
  protected readonly settings = inject(RegistrationSettings);
  protected readonly now = dayjs;

  /** Where the submit is: the result component shows it. */
  readonly state = signal<SubmitState>({ kind: 'idle' });
  protected readonly busy = computed(() => this.state().kind === 'submitting');
  /** What the server said about a field after the last submit, by field name. */
  readonly serverErrors = signal<Readonly<Record<string, string>>>({});

  /** Sends a valid value: the outcome comes from the control panel. */
  protected async send(value: Registration): Promise<void> {
    this.state.set({ kind: 'submitting' });
    this.serverErrors.set({});
    try {
      const result = await this.api.submit(value, this.settings.outcome());
      if (result.ok) {
        this.state.set({ kind: 'success', data: this.plain(result.data) });
      } else {
        this.serverErrors.set(result.fieldErrors);
        this.state.set({
          kind: 'serverError',
          formError: result.formError,
          fieldErrors: result.fieldErrors,
        });
      }
    } catch {
      this.state.set({ kind: 'networkError' });
    }
  }

  /** Dates become ISO strings, so the JSON of the success card is readable. */
  private plain(value: Registration): unknown {
    return JSON.parse(JSON.stringify(value)) as unknown;
  }

  /** The link of the summary: focus the field by name; the first invalid one without a name. */
  protected focus(form: HTMLElement, name?: string): void {
    focusFirstInvalid(form, name);
  }
}

import { Service } from '@angular/core';

/** The email the fake server reports as taken (async validation and server error demos). */
export const TAKEN_EMAIL = 'taken@example.com';

/** What the fake server does with a submit (the control panel of the demo picks one). */
export type SubmitOutcome = 'success' | 'serverError' | 'networkError';

/** The answer of the fake server. */
export type SubmitResult<T> =
  | { readonly ok: true; readonly data: T }
  | {
      readonly ok: false;
      readonly fieldErrors: Readonly<Record<string, string>>;
      readonly formError: string;
    };

const SUBMIT_DELAY = 1200;
const LOOKUP_DELAY = 300;

const CITIES = [
  'Amsterdam',
  'Berlin',
  'Lisbon',
  'London',
  'Madrid',
  'Paris',
  'Parma',
  'Prague',
  'Rome',
  'Vienna',
];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** A server for the Forms demos: it only waits and answers, nothing leaves the browser. */
@Service()
export class FakeRegistrationApi {
  /** Registers: answers after 1200 ms, as the outcome says. */
  async submit<T>(data: T, outcome: SubmitOutcome): Promise<SubmitResult<T>> {
    await wait(SUBMIT_DELAY);
    if (outcome === 'networkError') throw new Error('Network error');
    if (outcome === 'serverError') {
      return {
        ok: false,
        fieldErrors: {
          email: 'This email is already registered',
          city: 'We do not run events in this city yet',
        },
        formError: 'The server did not accept the registration',
      };
    }
    return { ok: true, data };
  }

  /** `false` for {@link TAKEN_EMAIL}. */
  async emailAvailable(email: string): Promise<boolean> {
    await wait(LOOKUP_DELAY + 200);
    return email.trim().toLowerCase() !== TAKEN_EMAIL;
  }

  /** City names that contain the text. */
  async cities(query: string): Promise<string[]> {
    await wait(LOOKUP_DELAY);
    const needle = query.trim().toLowerCase();
    return CITIES.filter((city) => city.toLowerCase().includes(needle));
  }
}

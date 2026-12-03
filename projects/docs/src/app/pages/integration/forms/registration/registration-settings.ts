import { Service, signal } from '@angular/core';
import type { SubmitOutcome } from './fake-registration-api';

/** The three ways to build the same form. */
export type Implementation = 'signal' | 'reactive' | 'template';

/** The control panel of the registration demo; the three implementations read it. */
@Service()
export class RegistrationSettings {
  readonly implementation = signal<Implementation>('signal');
  readonly variant = signal<'outlined' | 'filled' | 'standard'>('outlined');
  readonly size = signal<'small' | 'medium'>('medium');
  readonly outcome = signal<SubmitOutcome>('success');
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RegistrationPanel } from '../registration/registration-panel/registration-panel';
import { RegistrationReactiveForms } from '../registration/registration-reactive-forms/registration-reactive-forms';
import { RegistrationSettings } from '../registration/registration-settings';
import { RegistrationSignalForms } from '../registration/registration-signal-forms/registration-signal-forms';
import { RegistrationTemplateDriven } from '../registration/registration-template-driven/registration-template-driven';

/** The event registration form: one panel, three implementations of the same form. */
@Component({
  imports: [
    RegistrationPanel,
    RegistrationReactiveForms,
    RegistrationSignalForms,
    RegistrationTemplateDriven,
  ],
  selector: 'docs-forms-registration-demo',
  template: `
    <docs-registration-panel />
    @switch (settings.implementation()) {
      @case ('signal') {
        <docs-registration-signal-forms />
      }
      @case ('reactive') {
        <docs-registration-reactive-forms />
      }
      @case ('template') {
        <docs-registration-template-driven />
      }
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsRegistrationDemo {
  protected readonly settings = inject(RegistrationSettings);
}

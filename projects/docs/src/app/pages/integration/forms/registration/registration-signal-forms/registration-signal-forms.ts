import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  FormField,
  applyEach,
  disabled,
  email,
  form,
  max,
  maxLength,
  min,
  minLength,
  pattern,
  required,
  submit,
  validate,
  validateAsync,
} from '@angular/forms/signals';
import {
  MuiAutocomplete,
  MuiButton,
  MuiCheckbox,
  MuiFormControl,
  MuiFormControlLabel,
  MuiFormGroup,
  MuiFormLabel,
  MuiInputLabel,
  MuiMenuItem,
  MuiNativeSelect,
  MuiRadio,
  MuiRadioGroup,
  MuiRating,
  MuiSelect,
  MuiSlider,
  MuiSwitch,
  MuiTextareaAutosize,
  MuiTextField,
  MuiToggleButton,
  MuiToggleButtonGroup,
} from 'ngx-mui-material/material';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import {
  MuiDateField,
  MuiDatePicker,
  MuiDateTimePicker,
  MuiTimePicker,
} from 'ngx-mui-material/x-date-pickers';
import { FakeRegistrationApi } from '../fake-registration-api';
import { focusFirstInvalid } from '../focus-first-invalid';
import { RegistrationBase, emptyRegistration } from '../registration-base';
import {
  CHANNELS,
  CONTACTS,
  LABELS,
  COUNTRIES,
  INTERESTS,
  PHONE_PATTERN,
  PLANS,
  type Registration,
  SHIRT_SIZES,
  SKILLS,
  errorText,
  hasAnyChannel,
  isAdult,
  isStrongPassword,
  isWorkingFuture,
  passwordsMatch,
} from '../registration-fields';
import { RegistrationPanel } from '../registration-panel/registration-panel';
import { RegistrationResult, type FieldError } from '../registration-result/registration-result';

/** Top-level fields in the order of the form: the error summary follows it. */
const FIELDS = [
  'name',
  'email',
  'password',
  'confirm',
  'about',
  'country',
  'city',
  'plan',
  'contact',
  'channels',
  'terms',
  'birthday',
  'callTime',
  'slot',
  'phones',
] as const satisfies readonly (keyof Registration)[];

/** The event registration form built with Signal Forms: `form()`, a schema and `[formField]`. */
@Component({
  imports: [
    FormField,
    MuiAutocomplete,
    MuiButton,
    MuiCheckbox,
    MuiDateField,
    MuiDatePicker,
    MuiDateTimePicker,
    MuiFormControl,
    MuiFormControlLabel,
    MuiFormGroup,
    MuiFormLabel,
    MuiInputLabel,
    MuiMenuItem,
    MuiNativeSelect,
    MuiRadio,
    MuiRadioGroup,
    MuiNumberField,
    MuiRating,
    MuiSelect,
    MuiSlider,
    MuiSwitch,
    MuiTextareaAutosize,
    MuiTextField,
    MuiTimePicker,
    MuiToggleButton,
    MuiToggleButtonGroup,
    RegistrationPanel,
    RegistrationResult,
  ],
  selector: 'docs-registration-signal-forms',
  host: { style: 'display: block' },
  template: `
    <docs-registration-result
      [state]="state()"
      (retry)="onSubmit()"
      (again)="reset()"
      (focusField)="focusField($event)"
    />
    <form novalidate (submit)="$event.preventDefault(); onSubmit()">
      <mui-text-field
        [label]="l.name"
        [variant]="v()"
        [size]="sz()"
        [formField]="registration.name"
      />
      <mui-text-field
        type="email"
        [label]="l.email"
        [variant]="v()"
        [size]="sz()"
        [formField]="registration.email"
      />
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.password"
        [variant]="v()"
        [size]="sz()"
        [formField]="registration.password"
      />
      <mui-button size="small" variant="text" (click)="showPassword.set(!showPassword())">{{
        showPassword() ? l.hide : l.show
      }}</mui-button>
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.confirm"
        [variant]="v()"
        [size]="sz()"
        [formField]="registration.confirm"
      />
      <mui-text-field
        [label]="l.about"
        [multiline]="true"
        [minRows]="2"
        [variant]="v()"
        [size]="sz()"
        [helperText]="model().about.length + ' / 500'"
        [formField]="registration.about"
      />
      <mui-textarea-autosize
        [minRows]="2"
        [placeholder]="l.notes"
        [formField]="registration.notes"
      />
      <mui-text-field
        [select]="true"
        [label]="l.country"
        [variant]="v()"
        [size]="sz()"
        [formField]="registration.country"
      >
        @for (country of countries; track country.value) {
          <mui-menu-item [value]="country.value">{{ country.label }}</mui-menu-item>
        }
      </mui-text-field>
      <mui-form-control [size]="sz()">
        <mui-input-label id="interests-label">{{ l.interests }}</mui-input-label>
        <mui-select
          labelId="interests-label"
          [label]="l.interests"
          [multiple]="true"
          [formField]="registration.interests"
        >
          @for (interest of interests; track interest.value) {
            <mui-menu-item [value]="interest.value">{{ interest.label }}</mui-menu-item>
          }
        </mui-select>
      </mui-form-control>
      <mui-form-control [size]="sz()">
        <mui-input-label htmlFor="shirt">{{ l.shirt }}</mui-input-label>
        <mui-native-select id="shirt" [options]="shirts" [formField]="registration.shirt" />
      </mui-form-control>
      <mui-autocomplete
        [options]="cities()"
        [loading]="loadingCities()"
        [label]="l.city"
        [size]="sz()"
        [formField]="registration.city"
        (inputChange)="searchCities($event.value)"
      />
      <mui-autocomplete
        [options]="skills"
        [multiple]="true"
        [freeSolo]="true"
        [label]="l.skills"
        [size]="sz()"
        [formField]="registration.skills"
      />
      <mui-form-control>
        <mui-form-label id="plan-label">{{ l.plan }}</mui-form-label>
        <mui-radio-group aria-labelledby="plan-label" [row]="true" [formField]="registration.plan">
          @for (plan of plans; track plan.value) {
            <mui-form-control-label [label]="plan.label"
              ><mui-radio [value]="plan.value"
            /></mui-form-control-label>
          }
        </mui-radio-group>
      </mui-form-control>
      <mui-toggle-button-group
        [exclusive]="true"
        [aria-label]="l.contact"
        [formField]="registration.contact"
      >
        @for (contact of contacts; track contact.value) {
          <mui-toggle-button [value]="contact.value">{{ contact.label }}</mui-toggle-button>
        }
      </mui-toggle-button-group>
      <mui-form-control>
        <mui-form-label>{{ l.channels }}</mui-form-label>
        <mui-form-group [row]="true">
          <mui-form-control-label label="Email"
            ><mui-checkbox [formField]="registration.channels.email"
          /></mui-form-control-label>
          <mui-form-control-label label="SMS"
            ><mui-checkbox [formField]="registration.channels.sms"
          /></mui-form-control-label>
          <mui-form-control-label label="Push"
            ><mui-checkbox [formField]="registration.channels.push"
          /></mui-form-control-label>
        </mui-form-group>
        @if (registration.channels().invalid() && registration.channels().touched()) {
          <span role="alert">{{ l.atLeastOne }}</span>
        }
      </mui-form-control>
      <mui-form-control-label [label]="l.terms"
        ><mui-checkbox [formField]="registration.terms"
      /></mui-form-control-label>
      <mui-form-control-label [label]="l.newsletter"
        ><mui-switch [formField]="registration.newsletter"
      /></mui-form-control-label>
      <mui-slider
        [aria-label]="l.budget"
        valueLabelDisplay="auto"
        [formField]="$any(registration.budget)"
      />
      <mui-rating [aria-label]="l.experience" [formField]="registration.experience" />
      <mui-number-field [label]="l.guests" [formField]="registration.guests" />
      <mui-date-picker [label]="l.birthday" [formField]="registration.birthday" />
      <mui-date-field [label]="l.arrival" [formField]="registration.arrival" />
      <mui-time-picker [label]="l.callTime" [formField]="registration.callTime" />
      <mui-date-time-picker [label]="l.slot" [formField]="registration.slot" />
      @for (phone of registration.phones; track $index; let i = $index) {
        <div class="phone">
          <mui-text-field
            [label]="l.phone + ' ' + (i + 1)"
            [variant]="v()"
            [size]="sz()"
            [formField]="phone"
          />
          <mui-button
            size="small"
            variant="text"
            [disabled]="model().phones.length === 1"
            (click)="removePhone(i)"
            >{{ l.remove }}</mui-button
          >
        </div>
      }
      <mui-button size="small" variant="outlined" (click)="addPhone()">{{ l.addPhone }}</mui-button>
      <div class="actions">
        <mui-button type="submit" variant="contained" [loading]="busy()">{{
          l.register
        }}</mui-button>
        <mui-button variant="text" (click)="reset()">{{ l.clear }}</mui-button>
      </div>
    </form>
  `,
  styles: `
    form {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      max-width: 480px;
    }
    form > * {
      align-self: stretch;
    }
    .phone,
    .actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationSignalForms extends RegistrationBase {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly lookup = inject(FakeRegistrationApi);

  protected readonly countries = COUNTRIES;
  protected readonly interests = INTERESTS;
  protected readonly shirts = SHIRT_SIZES.map((value) => ({ value, label: value }));
  protected readonly skills = SKILLS;
  protected readonly plans = PLANS;
  protected readonly contacts = CONTACTS;
  protected readonly channels = CHANNELS;
  protected readonly v = this.settings.variant;
  protected readonly sz = this.settings.size;
  protected readonly showPassword = signal(false);
  protected readonly cities = signal<string[]>([]);
  protected readonly loadingCities = signal(false);

  readonly model = signal<Registration>(emptyRegistration());

  readonly registration = form(this.model, (path) => {
    required(path.name);
    min(path.guests, 1);
    max(path.guests, 10);
    minLength(path.name, 2);
    required(path.email);
    email(path.email);
    validateAsync(path.email, {
      params: ({ value }) => value() || undefined,
      factory: (params) =>
        resource({ params, loader: ({ params: address }) => this.lookup.emailAvailable(address) }),
      onSuccess: (free) => (free ? undefined : { kind: 'taken' }),
      onError: () => undefined,
    });
    required(path.password);
    validate(path.password, ({ value }) =>
      isStrongPassword(value()) ? undefined : { kind: 'weakPassword' },
    );
    required(path.confirm);
    validate(path.confirm, ({ value, valueOf }) =>
      passwordsMatch(valueOf(path.password), value()) ? undefined : { kind: 'mismatch' },
    );
    maxLength(path.about, 500);
    required(path.country);
    required(path.city);
    required(path.contact);
    validate(path.channels, ({ value }) =>
      hasAnyChannel(value()) ? undefined : { kind: 'atLeastOne' },
    );
    validate(path.terms, ({ value }) => (value() ? undefined : { kind: 'requiredTrue' }));
    required(path.birthday);
    validate(path.birthday, ({ value }) =>
      isAdult(value(), this.now()) ? undefined : { kind: 'adult' },
    );
    required(path.callTime);
    required(path.slot);
    validate(path.slot, ({ value }) =>
      isWorkingFuture(value(), this.now()) ? undefined : { kind: 'workingHours' },
    );
    applyEach(path.phones, (phone) => {
      required(phone);
      pattern(phone, PHONE_PATTERN);
    });
    disabled(path, () => this.busy());
  });

  protected readonly l = LABELS;

  /** Checks the form; a valid one goes to the server, an invalid one shows the summary. */
  async onSubmit(): Promise<void> {
    let sent = false;
    await submit(this.registration, async () => {
      sent = true;
      await this.send(this.model());
      const errors = this.serverErrors();
      return Object.keys(errors).map((name) => ({
        fieldTree: this.registration[name as 'email' | 'city'],
        kind: 'server',
        message: errors[name],
      }));
    });
    if (!sent) {
      this.state.set({ kind: 'invalid', errors: this.summary() });
      const first = this.summary()[0];
      if (first) this.focusField(first.name);
    }
  }

  /** Back to an empty form (after a success, or the Clear button). */
  reset(): void {
    this.registration().reset();
    this.model.set(emptyRegistration());
    this.state.set({ kind: 'idle' });
    this.serverErrors.set({});
  }

  protected focusField(name: string): void {
    focusFirstInvalid(this.host.nativeElement, name);
  }

  protected addPhone(): void {
    this.model.update((value) => ({ ...value, phones: [...value.phones, ''] }));
  }

  protected removePhone(index: number): void {
    this.model.update((value) => ({
      ...value,
      phones: value.phones.filter((_, i) => i !== index),
    }));
  }

  protected async searchCities(query: string): Promise<void> {
    this.loadingCities.set(true);
    this.cities.set(await this.lookup.cities(query));
    this.loadingCities.set(false);
  }

  private summary(): FieldError[] {
    const errors: FieldError[] = [];
    for (const name of FIELDS) {
      const field = this.registration[name]();
      if (!field.invalid()) continue;
      const first = field.errors()[0];
      errors.push({ name, message: first ? errorText(first) : errorText({ kind: 'required' }) });
    }
    return errors;
  }
}

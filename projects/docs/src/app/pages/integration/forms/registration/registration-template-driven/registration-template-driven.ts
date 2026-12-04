import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  type AbstractControl,
  type AsyncValidatorFn,
  FormsModule,
  NgForm,
  type ValidationErrors,
  type ValidatorFn,
} from '@angular/forms';
import { EMPTY, filter, firstValueFrom, from, map, startWith, switchMap, timer } from 'rxjs';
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
import { type Dayjs } from 'dayjs';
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
  CONTACTS,
  COUNTRIES,
  INTERESTS,
  LABELS,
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

import { Validate, ValidateAsync } from '../validate';

/** Controls in the order of the form: the error summary follows it. */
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
] as const;

/** The event registration form built with template-driven forms: `ngModel` and validator directives. */
@Component({
  imports: [
    FormsModule,
    Validate,
    ValidateAsync,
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
  selector: 'docs-registration-template-driven',
  host: { style: 'display: block' },
  template: `
    <docs-registration-result
      [state]="state()"
      (retry)="onSubmit()"
      (again)="reset()"
      (focusField)="focusField($event)"
    />
    <form #f="ngForm" novalidate (submit)="$event.preventDefault(); onSubmit()">
      <mui-text-field
        [label]="l.name"
        [variant]="v()"
        [size]="sz()"
        name="name"
        [(ngModel)]="model.name"
        [required]="true"
        [minlength]="2"
      />
      <mui-text-field
        type="email"
        [label]="l.email"
        [variant]="v()"
        [size]="sz()"
        name="email"
        [(ngModel)]="model.email"
        [required]="true"
        [email]="true"
        [docsValidate]="emailRule"
        [docsValidateAsync]="emailFree"
        (ngModelChange)="clearServer('email')"
      />
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.password"
        [variant]="v()"
        [size]="sz()"
        name="password"
        [(ngModel)]="model.password"
        [required]="true"
        [docsValidate]="strongRule"
        (ngModelChange)="form().controls['confirm']?.updateValueAndValidity()"
      />
      <mui-button size="small" variant="text" (click)="showPassword.set(!showPassword())">{{
        showPassword() ? l.hide : l.show
      }}</mui-button>
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.confirm"
        [variant]="v()"
        [size]="sz()"
        name="confirm"
        [(ngModel)]="model.confirm"
        [required]="true"
        [docsValidate]="matchRule"
      />
      <mui-text-field
        [label]="l.about"
        [multiline]="true"
        [minRows]="2"
        [variant]="v()"
        [size]="sz()"
        [helperText]="model.about.length + ' / 500'"
        name="about"
        [(ngModel)]="model.about"
        [maxlength]="500"
      />
      <mui-textarea-autosize
        [minRows]="2"
        [placeholder]="l.notes"
        name="notes"
        [(ngModel)]="model.notes"
      />
      <mui-text-field
        [select]="true"
        [label]="l.country"
        [variant]="v()"
        [size]="sz()"
        name="country"
        [(ngModel)]="model.country"
        [required]="true"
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
          name="interests"
          [(ngModel)]="model.interests"
        >
          @for (interest of interests; track interest.value) {
            <mui-menu-item [value]="interest.value">{{ interest.label }}</mui-menu-item>
          }
        </mui-select>
      </mui-form-control>
      <mui-form-control [size]="sz()">
        <mui-input-label htmlFor="shirt">{{ l.shirt }}</mui-input-label>
        <mui-native-select id="shirt" [options]="shirts" name="shirt" [(ngModel)]="model.shirt" />
      </mui-form-control>
      <mui-autocomplete
        [options]="cities()"
        [loading]="loadingCities()"
        [label]="l.city"
        [size]="sz()"
        name="city"
        [(ngModel)]="model.city"
        [required]="true"
        [docsValidate]="cityRule"
        (ngModelChange)="clearServer('city')"
        (inputChange)="searchCities($event.value)"
      />
      <mui-autocomplete
        [options]="skills"
        [multiple]="true"
        [freeSolo]="true"
        [label]="l.skills"
        [size]="sz()"
        name="skills"
        [(ngModel)]="model.skills"
      />
      <mui-form-control>
        <mui-form-label id="plan-label">{{ l.plan }}</mui-form-label>
        <mui-radio-group
          aria-labelledby="plan-label"
          [row]="true"
          name="plan"
          [(ngModel)]="model.plan"
        >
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
        name="contact"
        [(ngModel)]="model.contact"
        [required]="true"
      >
        @for (contact of contacts; track contact.value) {
          <mui-toggle-button [value]="contact.value">{{ contact.label }}</mui-toggle-button>
        }
      </mui-toggle-button-group>
      <mui-form-control>
        <mui-form-label>{{ l.channels }}</mui-form-label>
        <mui-form-group [row]="true" ngModelGroup="channels" [docsValidate]="channelsRule">
          <mui-form-control-label label="Email"
            ><mui-checkbox name="email" [(ngModel)]="model.channels.email"
          /></mui-form-control-label>
          <mui-form-control-label label="SMS"
            ><mui-checkbox name="sms" [(ngModel)]="model.channels.sms"
          /></mui-form-control-label>
          <mui-form-control-label label="Push"
            ><mui-checkbox name="push" [(ngModel)]="model.channels.push"
          /></mui-form-control-label>
        </mui-form-group>
        @if (form().controls['channels']?.invalid && form().controls['channels']?.touched) {
          <span role="alert">{{ l.atLeastOne }}</span>
        }
      </mui-form-control>
      <mui-form-control-label [label]="l.terms"
        ><mui-checkbox name="terms" [(ngModel)]="model.terms" [docsValidate]="termsRule"
      /></mui-form-control-label>
      <mui-form-control-label [label]="l.newsletter"
        ><mui-switch name="newsletter" [(ngModel)]="model.newsletter"
      /></mui-form-control-label>
      <mui-slider
        [aria-label]="l.budget"
        valueLabelDisplay="auto"
        name="budget"
        [(ngModel)]="model.budget"
      />
      <mui-rating [aria-label]="l.experience" name="experience" [(ngModel)]="model.experience" />
      <mui-number-field [label]="l.guests" [min]="0" name="guests" [(ngModel)]="model.guests" />
      <mui-date-picker
        [label]="l.birthday"
        name="birthday"
        [(ngModel)]="model.birthday"
        [required]="true"
        [docsValidate]="adultRule"
      />
      <mui-date-field [label]="l.arrival" name="arrival" [(ngModel)]="model.arrival" />
      <mui-time-picker
        [label]="l.callTime"
        name="callTime"
        [(ngModel)]="model.callTime"
        [required]="true"
      />
      <mui-date-time-picker
        [label]="l.slot"
        name="slot"
        [(ngModel)]="model.slot"
        [required]="true"
        [docsValidate]="workingRule"
      />
      <div>
        @for (phone of model.phones; track $index; let i = $index) {
          <div class="phone">
            <mui-text-field
              [label]="l.phone + ' ' + (i + 1)"
              [variant]="v()"
              [size]="sz()"
              [name]="'phone' + i"
              [ngModel]="model.phones[i]"
              (ngModelChange)="model.phones[i] = $event"
              [required]="true"
              [pattern]="phonePattern"
            />
            <mui-button
              size="small"
              variant="text"
              [disabled]="model.phones.length === 1"
              (click)="removePhone(i)"
              >{{ l.remove }}</mui-button
            >
          </div>
        }
      </div>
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
export class RegistrationTemplateDriven extends RegistrationBase {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly lookup = inject(FakeRegistrationApi);

  readonly form = viewChild.required<NgForm>('f');
  /** The value of the form: `ngModel` reads and writes it. */
  model: Registration = emptyRegistration();

  protected readonly countries = COUNTRIES;
  protected readonly interests = INTERESTS;
  protected readonly shirts = SHIRT_SIZES.map((value) => ({ value, label: value }));
  protected readonly skills = SKILLS;
  protected readonly plans = PLANS;
  protected readonly contacts = CONTACTS;
  protected readonly v = this.settings.variant;
  protected readonly sz = this.settings.size;
  protected readonly l = LABELS;
  protected readonly phonePattern = PHONE_PATTERN;
  protected readonly showPassword = signal(false);
  protected readonly cities = signal<string[]>([]);
  protected readonly loadingCities = signal(false);

  // Validator functions for the `docsValidate` directive: they read the model when they run.
  protected readonly strongRule: ValidatorFn = (c) =>
    isStrongPassword(String(c.value ?? '')) ? null : { weakPassword: true };
  protected readonly matchRule: ValidatorFn = (c) =>
    passwordsMatch(this.model.password, String(c.value ?? '')) ? null : { mismatch: true };
  protected readonly termsRule: ValidatorFn = (c) => (c.value ? null : { requiredTrue: true });
  protected readonly adultRule: ValidatorFn = (c) =>
    isAdult((c.value as Dayjs | null) ?? null, this.now()) ? null : { adult: true };
  protected readonly workingRule: ValidatorFn = (c) =>
    isWorkingFuture((c.value as Dayjs | null) ?? null, this.now()) ? null : { workingHours: true };
  protected readonly channelsRule: ValidatorFn = (
    group: AbstractControl,
  ): ValidationErrors | null =>
    hasAnyChannel(group.value as Record<string, boolean>) ? null : { atLeastOne: true };
  protected readonly emailRule = this.serverRule('email');
  protected readonly cityRule = this.serverRule('city');
  /** `taken` when the fake server knows the address; waits for the typing to pause first. */
  protected readonly emailFree: AsyncValidatorFn = (control) =>
    timer(300).pipe(
      switchMap(() => from(this.lookup.emailAvailable(String(control.value)))),
      map((free) => (free ? null : { taken: true })),
    );

  /** The error of the last answer of the server stays until the user edits the field. */
  private serverRule(name: string): ValidatorFn {
    return () => {
      const message = this.serverErrors()[name];
      return message ? { server: { message } } : null;
    };
  }

  protected clearServer(name: string): void {
    if (!this.serverErrors()[name]) return;
    const { [name]: _gone, ...rest } = this.serverErrors();
    this.serverErrors.set(rest);
    this.form().controls[name]?.updateValueAndValidity();
  }

  /** Checks the form; a valid one goes to the server, an invalid one shows the summary. */
  async onSubmit(): Promise<void> {
    const form = this.form();
    // An asynchronous check (the address is free) may still be running.
    await firstValueFrom(
      (form.statusChanges ?? EMPTY).pipe(
        startWith(form.status),
        filter((status) => status !== 'PENDING'),
      ),
    );
    if (form.invalid) {
      for (const control of Object.values(form.controls)) control.markAsTouched();
      const errors = this.summary();
      this.state.set({ kind: 'invalid', errors });
      const first = errors[0];
      if (first) setTimeout(() => this.focusField(first.name), 50);
      return;
    }
    // While the server thinks, the form is disabled.
    form.form.disable({ emitEvent: false });
    await this.send(this.model);
    form.form.enable();
    for (const name of Object.keys(this.serverErrors())) {
      const control = form.controls[name];
      control?.updateValueAndValidity({ emitEvent: false });
      control?.markAsTouched();
    }
  }

  /** Back to an empty form (after a success, or the Clear button). */
  reset(): void {
    this.form().resetForm();
    this.model = emptyRegistration();
    this.state.set({ kind: 'idle' });
    this.serverErrors.set({});
  }

  protected focusField(name: string): void {
    const root = this.host.nativeElement;
    if (!focusFirstInvalid(root, name)) focusFirstInvalid(root);
  }

  addPhone(): void {
    this.model.phones = [...this.model.phones, ''];
  }

  removePhone(index: number): void {
    this.model.phones = this.model.phones.filter((_, i) => i !== index);
  }

  protected async searchCities(query: string): Promise<void> {
    this.loadingCities.set(true);
    this.cities.set(await this.lookup.cities(query));
    this.loadingCities.set(false);
  }

  private summary(): FieldError[] {
    const form = this.form();
    const errors: FieldError[] = [];
    const names: string[] = [...FIELDS, ...this.model.phones.map((_, i) => `phone${i}`)];
    for (const name of names) {
      const control = form.controls[name];
      if (!control || control.valid) continue;
      const [key, params] = Object.entries(control.errors ?? { required: true })[0] ?? [
        'required',
        {},
      ];
      errors.push({
        name,
        message: errorText(
          { kind: key },
          typeof params === 'object' ? (params as Record<string, unknown>) : {},
        ),
      });
    }
    return errors;
  }
}

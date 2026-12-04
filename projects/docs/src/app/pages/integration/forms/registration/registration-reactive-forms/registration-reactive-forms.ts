import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import {
  type AbstractControl,
  type AsyncValidatorFn,
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  type ValidationErrors,
  Validators,
} from '@angular/forms';
import { type Dayjs } from 'dayjs';
import { filter, firstValueFrom, from, map, startWith, switchMap, timer } from 'rxjs';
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
import { signal } from '@angular/core';
import { FakeRegistrationApi } from '../fake-registration-api';
import { focusFirstInvalid } from '../focus-first-invalid';
import { RegistrationBase, emptyRegistration } from '../registration-base';
import {
  CHANNELS,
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

/** Top-level controls in the order of the form: the error summary follows it. */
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
] as const;

/** The event registration form built with Reactive Forms: a typed `FormGroup` and `formControlName`. */
@Component({
  imports: [
    ReactiveFormsModule,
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
  selector: 'docs-registration-reactive-forms',
  host: { style: 'display: block' },
  template: `
    <docs-registration-result
      [state]="state()"
      (retry)="onSubmit()"
      (again)="reset()"
      (focusField)="focusField($event)"
    />
    <form novalidate [formGroup]="form" (submit)="$event.preventDefault(); onSubmit()">
      <mui-text-field
        [label]="l.name"
        [variant]="v()"
        [size]="sz()"
        formControlName="name"
        name="name"
      />
      <mui-text-field
        type="email"
        [label]="l.email"
        [variant]="v()"
        [size]="sz()"
        formControlName="email"
        name="email"
      />
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.password"
        [variant]="v()"
        [size]="sz()"
        formControlName="password"
        name="password"
      />
      <mui-button size="small" variant="text" (click)="showPassword.set(!showPassword())">{{
        showPassword() ? l.hide : l.show
      }}</mui-button>
      <mui-text-field
        [type]="showPassword() ? 'text' : 'password'"
        [label]="l.confirm"
        [variant]="v()"
        [size]="sz()"
        formControlName="confirm"
        name="confirm"
      />
      <mui-text-field
        [label]="l.about"
        [multiline]="true"
        [minRows]="2"
        [variant]="v()"
        [size]="sz()"
        [helperText]="form.controls.about.value.length + ' / 500'"
        formControlName="about"
        name="about"
      />
      <mui-textarea-autosize [minRows]="2" [placeholder]="l.notes" formControlName="notes" />
      <mui-text-field
        [select]="true"
        [label]="l.country"
        [variant]="v()"
        [size]="sz()"
        formControlName="country"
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
          formControlName="interests"
        >
          @for (interest of interests; track interest.value) {
            <mui-menu-item [value]="interest.value">{{ interest.label }}</mui-menu-item>
          }
        </mui-select>
      </mui-form-control>
      <mui-form-control [size]="sz()">
        <mui-input-label htmlFor="shirt">{{ l.shirt }}</mui-input-label>
        <mui-native-select id="shirt" [options]="shirts" formControlName="shirt" />
      </mui-form-control>
      <mui-autocomplete
        [options]="cities()"
        [loading]="loadingCities()"
        [label]="l.city"
        [size]="sz()"
        formControlName="city"
        name="city"
        (inputChange)="searchCities($event.value)"
      />
      <mui-autocomplete
        [options]="skills"
        [multiple]="true"
        [freeSolo]="true"
        [label]="l.skills"
        [size]="sz()"
        formControlName="skills"
      />
      <mui-form-control>
        <mui-form-label id="plan-label">{{ l.plan }}</mui-form-label>
        <mui-radio-group aria-labelledby="plan-label" [row]="true" formControlName="plan">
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
        formControlName="contact"
        name="contact"
      >
        @for (contact of contacts; track contact.value) {
          <mui-toggle-button [value]="contact.value">{{ contact.label }}</mui-toggle-button>
        }
      </mui-toggle-button-group>
      <mui-form-control>
        <mui-form-label>{{ l.channels }}</mui-form-label>
        <mui-form-group [row]="true" formGroupName="channels">
          <mui-form-control-label label="Email"
            ><mui-checkbox formControlName="email" name="email"
          /></mui-form-control-label>
          <mui-form-control-label label="SMS"
            ><mui-checkbox formControlName="sms"
          /></mui-form-control-label>
          <mui-form-control-label label="Push"
            ><mui-checkbox formControlName="push"
          /></mui-form-control-label>
        </mui-form-group>
        @if (form.controls.channels.invalid && form.controls.channels.touched) {
          <span role="alert">{{ l.atLeastOne }}</span>
        }
      </mui-form-control>
      <mui-form-control-label [label]="l.terms"
        ><mui-checkbox formControlName="terms" name="terms"
      /></mui-form-control-label>
      <mui-form-control-label [label]="l.newsletter"
        ><mui-switch formControlName="newsletter"
      /></mui-form-control-label>
      <mui-slider [aria-label]="l.budget" valueLabelDisplay="auto" formControlName="budget" />
      <mui-rating [aria-label]="l.experience" formControlName="experience" />
      <mui-number-field [label]="l.guests" [min]="0" formControlName="guests" />
      <mui-date-picker [label]="l.birthday" formControlName="birthday" name="birthday" />
      <mui-date-field [label]="l.arrival" formControlName="arrival" />
      <mui-time-picker [label]="l.callTime" formControlName="callTime" name="callTime" />
      <mui-date-time-picker [label]="l.slot" formControlName="slot" name="slot" />
      <div formArrayName="phones">
        @for (phone of form.controls.phones.controls; track phone; let i = $index) {
          <div class="phone">
            <mui-text-field
              [label]="l.phone + ' ' + (i + 1)"
              [variant]="v()"
              [size]="sz()"
              [formControlName]="i"
            />
            <mui-button
              size="small"
              variant="text"
              [disabled]="form.controls.phones.length === 1"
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
export class RegistrationReactiveForms extends RegistrationBase {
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
  protected readonly l = LABELS;
  protected readonly showPassword = signal(false);
  protected readonly cities = signal<string[]>([]);
  protected readonly loadingCities = signal(false);

  /** `taken` when the fake server knows the address; waits for the typing to pause first. */
  private readonly emailFree: AsyncValidatorFn = (control) =>
    timer(300).pipe(
      switchMap(() => from(this.lookup.emailAvailable(String(control.value)))),
      map((free) => (free ? null : { taken: true })),
    );

  /** The error of the last answer of the server stays until the user edits the field. */
  private serverError(name: string) {
    return (): ValidationErrors | null => {
      const message = this.serverErrors()[name];
      return message ? { server: { message } } : null;
    };
  }

  private readonly phone = () =>
    new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PHONE_PATTERN)],
    });

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, this.serverError('email')],
      asyncValidators: [this.emailFree],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        (c: AbstractControl<string>): ValidationErrors | null =>
          isStrongPassword(c.value) ? null : { weakPassword: true },
      ],
    }),
    confirm: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        (c: AbstractControl<string>): ValidationErrors | null =>
          passwordsMatch(String(c.parent?.get('password')?.value ?? ''), c.value)
            ? null
            : { mismatch: true },
      ],
    }),
    about: new FormControl('', { nonNullable: true, validators: Validators.maxLength(500) }),
    notes: new FormControl('', { nonNullable: true }),
    country: new FormControl('', { nonNullable: true, validators: Validators.required }),
    interests: new FormControl<string[]>([], { nonNullable: true }),
    shirt: new FormControl('M', { nonNullable: true }),
    city: new FormControl<string | null>(null, [Validators.required, this.serverError('city')]),
    skills: new FormControl<string[]>([], { nonNullable: true }),
    plan: new FormControl('free', { nonNullable: true }),
    contact: new FormControl<string | null>(null, Validators.required),
    channels: new FormGroup(
      {
        email: new FormControl(true, { nonNullable: true }),
        sms: new FormControl(false, { nonNullable: true }),
        push: new FormControl(false, { nonNullable: true }),
      },
      (group): ValidationErrors | null =>
        hasAnyChannel(group.value as Record<string, boolean>) ? null : { atLeastOne: true },
    ),
    terms: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue }),
    newsletter: new FormControl(true, { nonNullable: true }),
    budget: new FormControl<number[]>([20, 80], { nonNullable: true }),
    experience: new FormControl<number | null>(null),
    guests: new FormControl<number | null>(null, [Validators.min(1), Validators.max(10)]),
    birthday: new FormControl<Dayjs | null>(null, [
      Validators.required,
      (c: AbstractControl<Dayjs | null>) => (isAdult(c.value, this.now()) ? null : { adult: true }),
    ]),
    arrival: new FormControl<Dayjs | null>(null),
    callTime: new FormControl<Dayjs | null>(null, Validators.required),
    slot: new FormControl<Dayjs | null>(null, [
      Validators.required,
      (c: AbstractControl<Dayjs | null>) =>
        isWorkingFuture(c.value, this.now()) ? null : { workingHours: true },
    ]),
    phones: new FormArray([this.phone()]),
  });

  constructor() {
    super();
    // Editing a field the server complained about takes the complaint back.
    for (const name of ['email', 'city'] as const) {
      this.form.controls[name].valueChanges.subscribe(() => {
        if (!this.serverErrors()[name]) return;
        const { [name]: _gone, ...rest } = this.serverErrors();
        this.serverErrors.set(rest);
      });
    }
    // The confirmation depends on the password: check it again when the password changes.
    this.form.controls.password.valueChanges.subscribe(() =>
      this.form.controls.confirm.updateValueAndValidity(),
    );
  }

  /** Checks the form; a valid one goes to the server, an invalid one shows the summary. */
  async onSubmit(): Promise<void> {
    // An asynchronous check (the address is free) may still be running.
    await firstValueFrom(
      this.form.statusChanges.pipe(
        startWith(this.form.status),
        filter((status) => status !== 'PENDING'),
      ),
    );
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const errors = this.summary();
      this.state.set({ kind: 'invalid', errors });
      const first = errors[0];
      if (first) setTimeout(() => this.focusField(first.name), 50);
      return;
    }
    const value = this.form.getRawValue() as unknown as Registration;
    // While the server thinks, the form is disabled.
    this.form.disable({ emitEvent: false });
    await this.send(value);
    this.form.enable();
    for (const name of Object.keys(this.serverErrors())) {
      const control = this.form.get(name);
      control?.updateValueAndValidity({ emitEvent: false });
      control?.markAsTouched();
    }
  }

  /** Back to an empty form (after a success, or the Clear button). */
  reset(): void {
    const empty = emptyRegistration();
    this.form.controls.phones.clear();
    this.form.controls.phones.push(this.phone());
    this.form.reset({ ...empty, phones: [''] } as never);
    this.state.set({ kind: 'idle' });
    this.serverErrors.set({});
  }

  protected focusField(name: string): void {
    const root = this.host.nativeElement;
    if (!focusFirstInvalid(root, name)) focusFirstInvalid(root);
  }

  addPhone(): void {
    this.form.controls.phones.push(this.phone());
  }

  removePhone(index: number): void {
    this.form.controls.phones.removeAt(index);
  }

  protected async searchCities(query: string): Promise<void> {
    this.loadingCities.set(true);
    this.cities.set(await this.lookup.cities(query));
    this.loadingCities.set(false);
  }

  private summary(): FieldError[] {
    const errors: FieldError[] = [];
    for (const name of FIELDS) {
      const control = this.form.controls[name];
      if (control.valid) continue;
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

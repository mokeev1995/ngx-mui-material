import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiFormControlLabel, MuiRadio, MuiRadioGroup } from 'ngx-mui-material/material';
import { map } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radio-group-forms-demo',
  imports: [ReactiveFormsModule, MuiRadio, MuiRadioGroup, MuiFormControlLabel],
  template: `
    <form [formGroup]="form">
      <mui-radio-group formControlName="plan" aria-label="plan">
        <mui-form-control-label label="Free"><mui-radio value="free" /></mui-form-control-label>
        <mui-form-control-label label="Pro"><mui-radio value="pro" /></mui-form-control-label>
        <mui-form-control-label label="Team"><mui-radio value="team" /></mui-form-control-label>
      </mui-radio-group>
    </form>
    <code>{{ state().value }}</code>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioGroupFormsDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    plan: ['pro', Validators.required],
  });
  protected readonly state = toSignal(
    this.form.events.pipe(
      map(() => ({ value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid })),
    ),
    { initialValue: { value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid } },
  );
}

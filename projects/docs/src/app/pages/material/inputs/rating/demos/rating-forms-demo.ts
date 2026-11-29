import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiFormHelperText, MuiRating } from 'ngx-mui-material/material';
import { map } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-forms-demo',
  imports: [ReactiveFormsModule, MuiRating, MuiFormHelperText],
  template: `
    <form [formGroup]="form">
      <mui-rating aria-label="Your rating" formControlName="stars" />
    </form>
    <mui-form-helper-text [error]="!state().valid">{{
      state().valid
        ? t({ en: 'Thank you', ru: 'Спасибо' })
        : t({ en: 'Please rate', ru: 'Поставьте оценку' })
    }}</mui-form-helper-text>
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
export class RatingFormsDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).group({
    stars: [null as number | null, Validators.required],
  });
  protected readonly state = toSignal(
    this.form.events.pipe(
      map(() => ({ value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid })),
    ),
    { initialValue: { value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid } },
  );
}

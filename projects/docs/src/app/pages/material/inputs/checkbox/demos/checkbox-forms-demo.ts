import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiCheckbox, MuiFormControlLabel, MuiFormHelperText } from 'ngx-mui-material/material';
import { map } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-forms-demo',
  imports: [ReactiveFormsModule, MuiCheckbox, MuiFormControlLabel, MuiFormHelperText],
  template: `
    <form [formGroup]="form">
      <mui-form-control-label [label]="t({ en: 'Accept the terms', ru: 'Принимаю условия' })"
        ><mui-checkbox formControlName="terms"
      /></mui-form-control-label>
      <mui-form-control-label [label]="t({ en: 'Send me the news', ru: 'Присылать новости' })"
        ><mui-checkbox formControlName="news"
      /></mui-form-control-label>
    </form>
    <mui-form-helper-text [error]="!state().valid">{{
      state().valid
        ? t({ en: 'Ready', ru: 'Готово' })
        : t({ en: 'The terms must be accepted', ru: 'Условия нужно принять' })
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
export class CheckboxFormsDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    terms: [false, Validators.requiredTrue],
    news: [true],
  });
  protected readonly state = toSignal(
    this.form.events.pipe(
      map(() => ({ value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid })),
    ),
    { initialValue: { value: JSON.stringify(this.form.getRawValue()), valid: this.form.valid } },
  );
}
